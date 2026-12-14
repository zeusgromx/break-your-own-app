[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=ar)

# بدء سريع

يعرض النموذج رسالة نجاح رغم أن الخادم أعاد خطأ. اكتشف التأكيدات الخاطئة والطلبات المكررة وتجاوز المحتوى عرض شاشة الهاتف قبل النشر.

**[افتح المختبر التفاعلي ↗](https://zeusgromx.github.io/break-your-own-app/?lang=ar)** · [English](../README.md)

تحتاج إلى Node.js 22.15 أو أحدث مع Chrome أو Chromium أو Edge. لا حاجة إلى تثبيت حزم إضافية.

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang ar
```

يعرض المثال الأول ثلاثة أخطاء مقصودة وينتهي بالرمز 1. من المفترض أن تجتاز النسخة المصححة الاختبارات الثمانية.

```sh
node src/cli.js --demo --fixed --lang ar
```

## اختبر تطبيقك

ينفذ الأمر الأول خمسة فحوص للصفحة. عدّل محددات CSS ومسار الطلب في [example.json](../example.json) لاختبار خطأ الخادم وانقطاع الاتصال والنقر المزدوج.

```sh
node src/cli.js http://localhost:3000 --lang ar
node src/cli.js http://localhost:3000 --flow example.json --lang ar
```

استخدم بيئة اختبار محلية وبيانات وهمية. تُحفظ تقارير HTML وJSON ولقطات الشاشة في `byoa-reports`. احتفظ باللقطات دون نشرها.

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
