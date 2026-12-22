#!/usr/bin/env bash
# (اختياري للمطوّر فقط) إعادة توليد css/tailwind.css بعد إضافة كلاسات جديدة في HTML/JS
cd "$(dirname "$0")" || exit 1
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i tw-in.css -o css/tailwind.css --minify
echo "تم توليد css/tailwind.css"
