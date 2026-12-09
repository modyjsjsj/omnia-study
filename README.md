# أمنية — موقع ثابت جاهز للنشر

تطبيق مذاكرة كامل (مؤقت، مهام، مايند ماب، فلاش كاردز، كويز، مساعد Gemini) مبني بـ HTML و CSS و JS بس.
مفيش build ولا مكتبات ولا سيرفر: ارفع الملفات زي ما هي وخلاص.

## الملفات
- `index.html` — الصفحة الوحيدة، كل حاجة بتتحمّل منها.
- `assets/styles.css` — التصميم كله.
- `assets/omnia-app.js` — التطبيق (الشاشات، المؤقت، الخريطة، الكويز، المساعد).
- `assets/fonts/cairo-arabic.woff2` — الخط محمّل جوه الموقع، مش من النت.
- `assets/icon.svg` و `icon-192.png` و `icon-512.png` و `icon-maskable-512.png` — الأيقونات.
- `manifest.webmanifest` — بيانات التثبيت على الشاشة الرئيسية.
- `sw.js` — الشغل من غير نت (service worker).
- `.nojekyll` — عشان GitHub Pages ما يعدّلش الملفات.

## النشر على GitHub Pages
الريبو المستهدف: `omnia-study` واللينك النهائي `https://modyjsjsj.github.io/omnia-study/`.
لو الريبو موجود بالفعل، استبدل اللي جواه بمحتويات الفولدر ده (امسح الملف المؤقت القديم).

1. اعمل ريبو جديد على GitHub، اسمه `omnia-study`، وخليه **Public**.
2. ارفع محتويات الفولدر ده في أعلى مستوى الريبو (يعني `index.html` يبقى في الروت، مش جوه فولدر).
   - من الموقع: **Add file → Upload files** واسحب كل الملفات والفولدرات.
   - أو من التيرمنال:
     ```
     git init
     git add .
     git commit -m "Omnia v2"
     git branch -M main
     git remote add origin https://github.com/<username>/omnia.git
     git push -u origin main
     ```
3. من الريبو: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. استنى دقيقة، واللينك هيبقى: `https://<username>.github.io/omnia-study/`
5. افتحه من الموبايل، وبعدين من منيو المتصفح: **Add to Home screen**.

لازم الموقع يفتح على **HTTPS** (GitHub Pages بيديه تلقائي) عشان التثبيت على الشاشة والـ service worker يشتغلوا.

## مفتاح Gemini (مجاني)
1. افتح <https://aistudio.google.com/apikey> وسجّل دخول بحساب جوجل.
2. **Create API key** → انسخ المفتاح.
3. جوه التطبيق: دوس على أيقونة الإعدادات (النجمة اللي فوق) → الصق المفتاح → **احفظ**.

المفتاح بيتخزن على الجهاز نفسه (localStorage) وبس، ومش بيتبعت لأي حاجة غير جوجل.

## إيه اللي بيشتغل من غير نت
كل حاجة: المؤقت، المهام، الخريطة، البطاقات، والكويز. المساعد الذكي بس محتاج نت ومفتاح.

## إيه اللي بيتحفظ وفين
المهام والجلسات ونتايج الكويز والبطاقات والمفتاح: كلهم على المتصفح بتاع الجهاز (localStorage).
مفيش حساب ومفيش سيرفر، ولو مسحت بيانات المتصفح بيروحوا.
