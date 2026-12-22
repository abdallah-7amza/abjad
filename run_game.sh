#!/usr/bin/env bash
# تشغيل «مغامرة الحروف» على لينكس أو ماك
cd "$(dirname "$0")" || exit 1
PORT=8080
echo "تشغيل مغامرة الحروف على http://localhost:$PORT ..."
(sleep 1 && (xdg-open "http://localhost:$PORT" 2>/dev/null || open "http://localhost:$PORT" 2>/dev/null || true)) &
if command -v python3 >/dev/null 2>&1; then
  python3 -m http.server "$PORT"
elif command -v python >/dev/null 2>&1; then
  python -m http.server "$PORT"
elif command -v npx >/dev/null 2>&1; then
  npx --yes serve -l "$PORT" .
else
  echo "محتاج Python 3 أو Node. أو افتح index.html مباشرة."
  exit 1
fi
