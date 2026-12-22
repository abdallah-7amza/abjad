#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
يبني audio/voice-numbers.js من ملفات wav اللي طلعت من gen_numbers_voice.sh

  python3 assemble_numbers_voice.py sample  <wav_dir> <out.mp3>
  python3 assemble_numbers_voice.py build   <wav_dir> <app_dir>

sample : يعمل مقطع تجربة: المعلمة، سكتة، الأطفال الثلاثة مع بعض.
build  : يبني كل البنوك ويكتب <app_dir>/audio/voice-numbers.js
"""
import os, sys, json, base64, struct, subprocess

SR = 22050
PAD_S, PAD_E, GAP, EDGE = 0.12, 0.16, 0.05, 0.07
LETTERS = ['أ','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','ه','و','ي']
LETTER_IDX = {('%02d' % (i + 1)): ch for i, ch in enumerate(LETTERS)}


def ff(args):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + args, check=True)


def load(path):
    """wav/mp3 → list of floats عند 22050 mono"""
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
        capture_output=True, check=True).stdout
    n = len(raw) // 2
    return [v / 32768.0 for v in struct.unpack('<%dh' % n, raw)]


def pitch(path, ratio, tmpdir):
    """نفس المدة، نغمة مختلفة (للأطفال عشان ما يبقوش نفس الصوت)"""
    out = os.path.join(tmpdir, 'p_%s_%s.wav' % (ratio, os.path.basename(path)))
    ff(['-i', path, '-af', 'asetrate=%d*%s,aresample=%d,atempo=%s' % (SR, ratio, SR, 1.0 / ratio), out])
    return load(out)


def trim(pcm):
    peak = max((abs(x) for x in pcm), default=0.0)
    if peak <= 0.0001:
        return pcm
    thr = max(0.004, peak * 0.04)
    a, b = 0, len(pcm) - 1
    while a < len(pcm) and abs(pcm[a]) < thr:
        a += 1
    while b > a and abs(pcm[b]) < thr:
        b -= 1
    a = max(0, a - int(0.02 * SR))
    b = min(len(pcm), b + int(0.05 * SR))
    return pcm[a:b]


def norm(pcm, target=0.89):
    peak = max((abs(x) for x in pcm), default=0.0)
    if peak <= 0.0001:
        return pcm
    g = min(4.0, target / peak)
    return [max(-1.0, min(1.0, x * g)) for x in pcm]


def mix(tracks):
    """tracks: [(pcm, offset_ms, weight)] → مزيج واحد"""
    total = 0
    for pcm, off, _w in tracks:
        total = max(total, int(off * SR / 1000) + len(pcm))
    out = [0.0] * total
    for pcm, off, w in tracks:
        s = int(off * SR / 1000)
        for i, v in enumerate(pcm):
            out[s + i] += v * w
    return norm(out, 0.9)


def silence(sec):
    return [0.0] * int(sec * SR)


def write_mp3(pcm, path, kbps=32):
    raw = b''.join(struct.pack('<h', max(-32768, min(32767, int(v * 32767)))) for v in pcm)
    tmp = path + '.raw'
    with open(tmp, 'wb') as f:
        f.write(raw)
    ff(['-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', tmp, '-codec:a', 'libmp3lame',
        '-b:a', '%dk' % kbps, '-ar', str(SR), '-ac', '1', path])
    os.remove(tmp)


def build_sprite(clips):
    """clips: [(key, pcm)] → (pcm sprite, map{key:{p,s,e}})"""
    total = 0
    for _k, pcm in clips:
        total += int(PAD_S * SR) + len(pcm) + int(PAD_E * SR) + int(GAP * SR)
    master = [0.0] * total
    out_map = {}
    cursor = 0
    for key, pcm in clips:
        start_pad = int(PAD_S * SR)
        speech_start = cursor + start_pad
        master[speech_start:speech_start + len(pcm)] = pcm
        speech_end = speech_start + len(pcm)
        seg_end = speech_end + int(PAD_E * SR)
        s = max(0, (speech_start - int(EDGE * SR)) / SR)
        e = (speech_end + int(EDGE * SR)) / SR
        out_map[key] = {'p': 0, 's': round(s, 3), 'e': round(e, 3)}
        cursor = seg_end + int(GAP * SR)
    return master[:cursor], out_map


def b64(path):
    with open(path, 'rb') as f:
        return base64.b64encode(f.read()).decode('ascii')


def find(wav_dir, name):
    for ext in ('.wav', '.mp3', '.m4a', '.flac'):
        p = os.path.join(wav_dir, name + ext)
        if os.path.exists(p):
            return p
    return None


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'build'
    wav_dir = sys.argv[2]
    target = sys.argv[3]
    tmpdir = '/tmp/assemble_tmp'
    os.makedirs(tmpdir, exist_ok=True)

    def takes(prefix, n=None):
        """كل التسجيلات اللي بتبدأ بالبادئة، مرتبة"""
        got = []
        for i in range(1, 9) if n else [1]:
            p = find(wav_dir, '%s__%d' % (prefix, i) if n else prefix)
            if p:
                got.append(p)
        return got

    if mode == 'sample':
        t = find(wav_dir, 's_t_n5') or find(wav_dir, 't_n5')
        if not t:
            sys.exit('مفيش تسجيل للمعلمة')
        teacher = norm(trim(load(t)))
        kids = [find(wav_dir, 's_c_n5__%d' % i) for i in (1, 2, 3)]
        kids = [k for k in kids if k]
        if not kids:
            sys.exit('مفيش تسجيل للأطفال')
        tracks = []
        for i, p in enumerate(kids):
            r = [1.0, 1.045, 0.955][i % 3]
            tracks.append((norm(trim(pitch(p, r, tmpdir))), [0, 45, 95][i % 3], [1.0, 0.9, 0.85][i % 3]))
        chorus = mix(tracks)
        out = silence(0.35) + teacher + silence(1.1) + chorus + silence(0.35)
        write_mp3(out, target, 48)
        print('sample →', target, '%.2fs' % (len(out) / SR))
        return

    # ---------------- build ----------------
    app = target
    teacher_clips, chorus_clips = [], []
    ln_kid, ln_chorus, hk_kid, nb_fix = [], [], [], []

    # المعلمة
    for name in sorted(os.listdir(wav_dir)):
        if not name.startswith('t_') or '__' in name:
            continue
        base = os.path.splitext(name)[0]
        key = base[2:]
        if key == 'word_samaa':
            nb_fix.append(('سَمَاءٌ', norm(trim(load(os.path.join(wav_dir, name))))))
        else:
            teacher_clips.append((key, norm(trim(load(os.path.join(wav_dir, name))))))

    # الأطفال: أرقام (كورس) + حروف (كورس + طفل واحد) + حركات
    keys = set()
    for name in os.listdir(wav_dir):
        if name.startswith('c_') and '__' in name:
            keys.add(os.path.splitext(name)[0].rsplit('__', 1)[0])
    for base in sorted(keys):
        parts = []
        for i in (1, 2, 3):
            p = find(wav_dir, '%s__%d' % (base, i))
            if p:
                parts.append((p, i))
        if not parts:
            continue
        if base.startswith('c_ln_'):
            num = base[5:]
            ch = LETTER_IDX.get(num)
            if not ch:
                continue
            ln_kid.append((ch, norm(trim(load(parts[0][0])))))
            tracks = []
            for p, i in parts:
                r = [1.0, 1.045, 0.955][(i - 1) % 3]
                tracks.append((norm(trim(pitch(p, r, tmpdir))), [0, 45, 95][(i - 1) % 3],
                               [1.0, 0.9, 0.85][(i - 1) % 3]))
            ln_chorus.append((ch, mix(tracks)))
        else:
            key = base[2:]
            tracks = []
            for p, i in parts:
                r = [1.0, 1.045, 0.955][(i - 1) % 3]
                tracks.append((norm(trim(pitch(p, r, tmpdir))), [0, 45, 95][(i - 1) % 3],
                               [1.0, 0.9, 0.85][(i - 1) % 3]))
            chorus_clips.append((key, mix(tracks)))

    for name in sorted(os.listdir(wav_dir)):
        if name.startswith('c_hk_') and '__' not in name:
            hk_kid.append((os.path.splitext(name)[0][5:], norm(trim(load(os.path.join(wav_dir, name))))))

    out = []
    out.append("/* ============================================================\n"
               "   أصوات قسم الأرقام + صدى الأطفال (base64)\n"
               "   الملف: audio/voice-numbers.js\n"
               "   متولد من gen_numbers_voice.sh (Gemini TTS، صوت المعلمة Aoede\n"
               "   ومجموعة أطفال Leda + Autonoe + Zephyr).\n"
               "   معدل الترميز: %d هرتز، mono، %d kbps — نفس بنوك الحروف.\n"
               "   ============================================================ */\n"
               "'use strict';\n" % (SR, 32))

    def emit(name, clips, label):
        if not clips:
            out.append('const %s_B64 = "";\nconst %s_MAP = {};\n' % (name, name))
            return
        mp3 = os.path.join(tmpdir, name + '.mp3')
        master, m = build_sprite(clips)
        write_mp3(master, mp3)
        out.append('/* %s — %d مقطع، %.1f ثانية */\n' % (label, len(clips), len(master) / SR))
        out.append('const %s_B64 = "%s";\n' % (name, b64(mp3)))
        out.append('const %s_MAP = %s;\n\n' % (name, json.dumps(m, ensure_ascii=False, separators=(',', ':'))))

    emit('NUM_VOICE', teacher_clips, 'المعلمة')
    emit('NUM_CHORUS', chorus_clips, 'أطفال يكرروا الأرقام')
    emit('LN_KID', ln_kid, 'أسماء الحروف — طفل واحد')
    emit('LN_CHORUS', ln_chorus, 'أسماء الحروف — مجموعة')
    emit('HK_KID', hk_kid, 'أسماء الحركات — طفل')
    emit('NB_FIX', nb_fix, 'تصحيحات بنك المعلمة')

    path = os.path.join(app, 'audio', 'voice-numbers.js')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(''.join(out))
    print('wrote', path)
    print('teacher=%d chorus=%d ln_kid=%d ln_chorus=%d hk=%d nb_fix=%d' %
          (len(teacher_clips), len(chorus_clips), len(ln_kid), len(ln_chorus), len(hk_kid), len(nb_fix)))


if __name__ == '__main__':
    main()
