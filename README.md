# Obsidian Agency Website (Release-Ready v1.0)

الموقع الرسمي لوكالة **Obsidian** لتطوير المواقع الإلكترونية للأنشطة التجارية في مصر (الإصدار الأول جاهز للنشر على GitHub Pages بدون Backend).

## الصفحات المتوفرة
- `index.html`: الصفحة الرئيسية (Hero، ملخص الخدمات، معرض أعمال كافيه وسط البلد، الباقات، خطوات العمل، الأسئلة الشائعة، والتواصل).
- `services.html`: صفحة الخدمات التفصيلية (Business Websites، Restaurant & Cafe Websites، Landing Pages، Website Redesign، Website Maintenance، Custom Booking Systems).
- `pricing.html`: صفحة الباقات والأسعار المبدئية وجدول المقارنة السريعة والأسئلة الشائعة.

## البنية التقنية والمميزات
- **الهوية البصرية (Obsidian Fusion):** `#09090B` للأقسام الداكنة، `#F8FAFC` للمحتوى، `#D9A441` للتمييز، وخطوط `Readex Pro` للعربية و`Plus Jakarta Sans` للإنجليزية.
- **فصل البيانات (`js/data.js` و`js/data-service.js`):** طبقة جلب بيانات موحدة جاهزة للانتقال مستقبلاً إلى Cloud Firestore في الإصدار الثاني.
- **نظام اللغتين (`AR / EN`):** تبديل فوري بين العربية (`RTL`) والإنجليزية (`LTR`) مع حفظ اختيار المستخدم في `localStorage` والحفاظ على موضع شريحة الصور.
- **معرض الصور التفاعلي (`Animated Carousel & Lightbox`):** دعم السحب باللمس (`Swipe`)، الأسهم، النقاط، الصور المصغرة، لوحة المفاتيح، Focus Trap، ومزامنة الشريحة عند الإغلاق.
- **الأداء وSEO والوصول:** صور بصيغة `WebP` خفيفة مع نسخ `JPG` احتياطية، أيقونات `Favicon`، `robots.txt`، `sitemap.xml`، `Canonical URLs`، `Open Graph`، `Schema.org JSON-LD`، ورابط `Skip to main content`.

## ملاحظة النشر على GitHub Pages
- الروابط المطلقة في `canonical` و`og:url` و`og:image` و`sitemap.xml` مضبوطة على `https://abdox2028-wq.github.io/obsidian-agency/`. في حال تغيير اسم المستودع (Repository) على GitHub، يُرجى تحديث اسم المجلد في تلك الروابط.
