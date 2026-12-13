# مراجعة ملفات PS5 WebKit Autoloader المرفقة

تاريخ المراجعة: 13 ديسمبر 2026

## الملفات التي تمت مراجعتها

| الملف | SHA-256 | النتيجة |
|---|---|---|
| `ps5-webkit-autoloader-0.9.0.zip` | `f032d0d23a23a751b4364d3a108919d5c6a1dacb4f2381127f15a64859108af4` | مصدر v0.9.0؛ ليس حزمة بناء مكتملة لأن مجلدات Git submodules موجودة كأماكن فارغة ولا تتضمن محتوياتها. |
| `webkit-autoloader-host_v0.9.1-pre-8736bec.py` | `0498c3dbda463e04848fdf309a9ed1387809ff803fc574a9b85900b900553542` | مضيف PC تجريبي v0.9.1-pre؛ اجتاز فحص صياغة Python، ولم يُعتمد كملف تنزيل للموقع. |

## نتائج التحقق

- يذكر README وسجل تغييرات v0.9.0 أن النطاق المعلن هو Firmware 3.00–13.60، وأن Wobkot/Relapse هو مسار الاستغلال المستخدم في ذلك الإصدار.
- توضح تعليمات المشروع أن التهيئة الأولى تتم عبر مضيف محلي على الحاسوب أو عبر Installer ELF على جهاز مهيأ مسبقاً؛ وبعد تثبيت الاختصار وتخزين الملفات محلياً يمكن تشغيله دون خادم خارجي.
- نجحت الاختبارات المحلية التالية: `test_autoload_payload.js` و`test_installer.js` و`test_selection_flow.js`.
- لم يكتمل `test_elfldr_check.js` و`test_modular_build.py` لأن أرشيف ZIP لا يحتوي على محتويات submodules المطلوبة (ومنها `ps5-webkit-remote-loader` وWobkot). لذلك لم يُنتج من الأرشيف ملف Installer ELF جديد ولم يتم بناء مضيف جديد.
- اجتاز ملف Python التجريبي `py_compile`. هذا يتحقق من الصياغة فقط ولا يثبت سلامة التشغيل أو توافق الجهاز.
- ملف المضيف التجريبي يتضمن شهادة ومفتاح TLS مضمّنين ويشغّل خدمات DNS/HTTPS محلية بحسب خياراته. لا نعيد استضافته على GitHub Pages ولا نعرضه على أنه نسخة مستقرة. لا توجد نتيجة فحص ساكن مختصر يمكن أن تضمن خلوه من كل المخاطر.
- لم تُجرَ تجربة على جهاز PS5 فعلي، ولم يتم التحقق من نجاح الاستغلال أو التثبيت على Firmware محدد.

## ما تم دمجه في معرض الياسري

أُضيفت روابط مباشرة إلى ملفات الإصدار المستقر الرسمي v0.9.0 من صفحة GitHub الأصلية:

- [PS5 Installer ELF](https://github.com/itsPLK/ps5-webkit-autoloader/releases/download/v0.9.0/webkit-autoloader-installer_v0.9.0.elf)
- [مضيف الحاسوب Python](https://github.com/itsPLK/ps5-webkit-autoloader/releases/download/v0.9.0/webkit-autoloader-host_v0.9.0.py)
- [مضيف Windows](https://github.com/itsPLK/ps5-webkit-autoloader/releases/download/v0.9.0/webkit-autoloader-host_v0.9.0.exe)
- [صفحة الإصدار الرسمية](https://github.com/itsPLK/ps5-webkit-autoloader/releases/tag/v0.9.0)

لا تُنسخ ملفات الاستغلال أو الحمولات إلى استضافة GitHub Pages؛ تبقى التنزيلات من المصدر الرسمي للمطور. لم تُعدّل ملفات PS4 أو سلاسلها في هذا التغيير.
