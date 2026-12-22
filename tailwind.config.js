/** إعداد Tailwind: نولّد CSS ثابتاً (مرة واحدة) ليعمل التنسيق بدون إنترنت */
module.exports = {
  content: ['./index.html', './js/**/*.js', './data/**/*.js'],
  theme: { extend: {} },
};
