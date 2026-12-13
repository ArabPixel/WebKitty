<div align="center">

# WebKitty

<img src="includes/assets/icons/webkitty.svg" width="220" alt="WebKitty Logo">

**A modular collection of WebKit-based exploit chains for the PlayStation 4.**

*(Formerly known as PSFree Enhanced)*

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](LICENSE)
[![GitHub issues](https://img.shields.io/github/issues/ArabPixel/WebKitty)](https://github.com/ArabPixel/WebKitty/issues)
[![GitHub stars](https://img.shields.io/github/stars/ArabPixel/WebKitty)](https://github.com/ArabPixel/WebKitty/stargazers)

[Features](#features) • [Firmware Compatibility](#supported-by-this-repository) • [Deployment](#deployment--hosting) • [Screenshots](#screenshots) • [Contributing](#contribution) • [Credits](#credits)

</div>

---

## Features

### Core Exploit & Execution
- **Auto-detection:** Automatically detects console type and firmware version.
- **WebKit Exploits:** Entry point via the console's web browser using **PSFree**, **Bad Hoist**, **CSSFontFace** or **slopkit**.
- **Kernel Exploits:** Escalates privileges to kernel level using **Lapse**, **Netctrl**, **Relapse**, or **Sleirsgoevy's 6.7x**.
- **Payload Loader:** After successful kernel exploitation, payloads or listens for incoming payloads on port `9020`.
- **Barebone Jailbreak Experience option:** Executes the exploit in a minimal DOM footprint and automatically redirects back to the main page upon completion.
- **Firmware-Based Caching:** Caches *only* what your specific firmware version requires instead of caching everything offline.

### Interface & Customization
- **Themes & Layouts:** Customizable layout modes with independent theme options.
- **HEN Flavor Selector:** Toggle between **HEN** and **GoldHEN**, with integrated GoldHEN version selection.
- **Descriptive Payload Selection:** Clear descriptions and unsupported payload loading protection.
- **Multilingual Support:** Dynamic language switcher.

### Advanced Local & Network Features
Offers expanded functionality when hosted locally on a PC or PS4 using **[PS4-Websrv](https://github.com/ArabPixel/ps4-websrv)**:
- **Network Scanner:** Ability to scan the local network to find the PS4.
- **Remote Payload Delivery:** Send the available or custom payloads from any smart device directly to the PS4.

---

## Supported by this Repository

This table indicates firmware versions for which the *current version* of this repository provides a functional and tested exploit chain.

| Userland | Kernel | Firmware |
| :--- | :---: | :--- |
| **Have A Bad Time & <br> Stack Unitialized Read** | Bpf Double Free | 4.50 - 5.07 |
| **Bad Hoist** | sleirsgoevy's kexploit | 6.70 - 6.72 |
| **PSFree** | Lapse | 7.00 - 9.60 |
| **CSSFontFace** | Lapse | 7.00 - 11.02 |
| **CSSFontFace** | Netctrl | 9.00 - 11.02 |
| **Wobkot (Slopkit)**      | Lapse |   9.00 - 12.02 |
| **Slopkit**     | Lapse  |  10.00 - 12.02 |
| **Slopkit**     | Netctrl  |  12.50 - 13.00 |
| **Slopkit**     | Relapse  |  12.50 - 13.52 |
| **Slopkit**     | Afterglow  |  14.00 - 14.02 |
| **Payload Loader** | - | 5.05 - latest |

---

## Deployment & Hosting

### Option 1: Access via Remote Host
Open the PS4 web browser and navigate directly http://webkitty.arabpixel.net/
> In case the above link can not be resolved or similarly, you may want to attempt to use the following mirror of WebKitty: arabpixel.gitlab.io/WebKitty

### Option 2: Local Hosting (PC / PS4 Server)
1. Clone the repository:
   ```bash
   git clone https://github.com/ArabPixel/WebKitty.git
   ```
2. Serve the directory using any standard Web server (e.g., Nginx, Apache, Python HTTP server, or **[PS4-Websrv](https://github.com/ArabPixel/ps4-websrv)**).
3. Open the browser on your PS4, that's it!

---

## TODO List
- [ ] Support lower firmwares by adding other exploits

---

## Screenshots

<details>
<summary><b>📸 Click here to view Screenshots & Previews</b></summary>
<br>

<table align="center" style="border: none;">
  <tr>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/default-layout-1.png" width="350" alt="Default Layout: Initial Screen">
      <br>
      <b>Default Layout: Initial Screen</b>
    </td>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/default-layout-2.png" width="350" alt="Default Layout: Exploit Screen">
      <br>
      <b>Default Layout: Exploit Screen</b>
    </td>
  </tr>
  <tr>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/compact-layout.png" width="350" alt="Compact Layout (Combined)">
      <br>
      <b>Compact Layout (Combined)</b>
    </td>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/compact-layout-vibrant.png" width="350" alt="Compact Layout (Combined, Vibrant)">
      <br>
      <b>Compact Layout (Vibrant)</b>
    </td>
  </tr>
  <tr>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/settings-vibrant.png" width="350" alt="Settings">
      <br>
      <b>Settings</b>
    </td>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/about-vibrant.png" width="350" alt="About">
      <br>
      <b>About</b>
    </td>
  </tr>
  <tr>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/customization-vibrant.png" width="350" alt="Customization">
      <br>
      <b>Customization</b>
    </td>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/about-catppuccino.png" width="350" alt="About Catppuccino">
      <br>
      <b>About Catppuccino</b>
    </td>
  </tr>
  <tr>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/catppuccino-layout-1.png" width="350" alt="Catppuccino">
      <br>
      <b>Catppuccino: Initial Screen</b>
    </td>
    <td align="center" style="border: none;">
      <img src="includes/assets/showcase/catppuccino-layout-2.png" width="350" alt="Catppuccino">
      <br>
      <b>Catppuccino: Exploit Screen</b>
    </td>
  </tr>
</table>

</details>

---

## Contribution

You can contribute to WebKitty by:
- Creating pull requests for new translations in the [`languages` folder](includes/js/languages).
- Modifying, updating, or implementing new host features.
- Reporting bugs or suggesting enhancements via [issues](https://github.com/ArabPixel/WebKitty/issues/new).
- In case your PR has edits inside `jailbreak.js` file, do not forget to generate `jailbreak-legacy.js` by typing
```
npm install # in case you didn't install them already.
npm run build
```

> **Important:** If your PR includes a new file, don't forget to add it to the respective firmware-based manifest files!

---

## Copyright and Authors

AGPL-3.0-or-later (see [LICENSE](LICENSE)). Part of this repo belongs to the group `anonymous`. We refer to anonymous contributors as "anonymous" as well.

---

## Credits in no particular order
- **abc:** For PSFree userland and Lapse kernel exploits.
- **Al-Azif:** For the modular (multi-file) PSFree Lapse and AIO workaround implementations.
- **anonymous:** For PS4 firmware kernel dumps.
- **Dr.Yenyen:** For intensive multi-firmware testing.
- **Egycnq:** Porting Netctrl to slopkit.
- **Feyzee61:** For the PSFree lapse bundle (single file) and 6.7x exploit implementations.
- **Fire30:** For Bad Hoist userland exploit.
- **GattoDev:** For the WebKitty logo.
- **Jordy and Sonic-Iso:** Original Slopkit project.
- **Nathan Fargo and ufm42:** For CSSFontFace userland exploit.
- **Payload developers:** For their payloads.
- **Nazky:** For being the first host I took a peek at.
- **qwertyoruiopz:** for BPF Double Free
- **Raw Game:** For implementing a PS4 port for the Slopkit Lapse and Netctrl and also SlopKit Relapse.
- **sleirsgoevy:** For 6.7x kernel exploit. 
- **TheFlow:** For Netctrl kernel exploit.
- **ufm42:** For CSSFontFace Netctrl and Lapse and Wobkot Lapse implementations.
- **m0zz:** For slopkit afterglow source

Check the appropriate files for any **extra** contributors. Unless otherwise stated, everything here can also be credited to us.


---

## معرض الياسري — تكامل PS4 وPS5

هذه النسخة تضيف واجهة عربية موحدة باسم **معرض الياسري** (باب الشرقي — بغداد)، مع الإبقاء على مسارات PS4 الأصلية ودمج مركز معلومات PS5 داخل الصفحة الرئيسية `index.html`.

### PlayStation 4
- تعتمد وظائف PS4 وسلاسل الاستغلال والحمولات على ملفات المشروع الأصلية.
- لا تُعدّ إضافة مركز PS5 بديلاً عن ملفات PS4 أو تعديلًا على سلاسلها.

### PlayStation 5
- مركز PS5 داخل `index.html` يربط إلى مشروع [PS5 WebKit Autoloader](https://github.com/itsPLK/ps5-webkit-autoloader) الرسمي.
- المرجع المستقر الموصى به في هذا التحديث هو **v0.9.0**؛ يتضمن Wobkot/Relapse ويذكر سجل الإصدار أن Relapse يعمل دون اتصال بعد الإعداد.
- النطاق المعلن للمشغّل هو **3.00–13.60**. هذا نطاق المشروع المعلن، وليس ضماناً بأن كل حمولة أو كل إصدار فرعي سيعمل بالنتيجة نفسها.
- لا يعلن هذا الدليل عن سلسلة كسر حماية عامة مكتملة لـFirmware **14.00 أو أحدث** (حتى 13 ديسمبر 2026). لا تحدّث جهازك لمجرد التجربة قبل التحقق من التوافق.
- الإصدار **v0.9.1-pre** إصدار تجريبي؛ لا يُستخدم كخيار افتراضي بدلاً من الإصدار المستقر.
- التثبيت الأولي يتطلب اتباع README الرسمي عبر حاسوب وشبكة محلية، أو ELF Loader لجهاز مهيأ مسبقاً. بعد نجاح التخزين المحلي يمكن تشغيل الاختصار المحلي دون خادم خارجي؛ كسر الحماية غير دائم وقد يلزم تشغيله مجدداً بعد إعادة التشغيل.
- الفاحص داخل الصفحة يتحقق من نطاق المشغّل فقط، ولا ينفذ الاستغلال ولا يضمن نجاح Kernel أو HEN أو Payload.
- مراجع تقنية إضافية: [Wobkot](https://github.com/ufm42/wobkot)، [Relapse](https://github.com/ntfargo/Relapse-Exploit)، [etaHEN](https://github.com/etaHEN/etaHEN)، و[PS5 UMTX Jailbreak](https://github.com/PS5Dev/PS5-UMTX-Jailbreak). UMTX مسار بحثي منفصل وله قيود ولا يُعرض هنا على أنه بديل كامل لـHEN.

### ملاحظات التطوير
- صفحة PS4 وPS5 الموحدة هي `index.html`.
- تبقى `ps5.html` صفحة مستقلة قديمة محفوظة في المستودع، لكنها ليست وجهة التنقل الأساسية.
- يُحافظ على حقوق وتراخيص كل مشروع خارجي، وتُنزّل الملفات التنفيذية من صفحات الإصدارات الرسمية فقط.


### لوحة تحرير محتوى المعرض
- افتح `admin.html` من الموقع للوصول إلى محرر المحتوى العربي.
- يدعم تعديل اسم المعرض والعنوان والعناوين التعريفية وأرقام التواصل.
- زر **حفظ مسودة** يحفظ محلياً في المتصفح الحالي فقط.
- زر **تنزيل ملف الإعدادات للنشر** ينشئ `site-config.json`. لاستبدال الإعدادات العامة، ارفع الملف الناتج إلى جذر المستودع واعتمد commit جديداً.
- لا يحتوي المحرر على رمز وصول GitHub ولا يدّعي وجود نظام دخول أو صلاحيات خلفية. إذا أريد تحرير مباشر متعدد المستخدمين، يجب إضافة خدمة خلفية موثوقة ومصادقة خادمية قبل تفعيل ذلك.

## مراجعة ملفات PS5 Autoloader المرفقة (13 ديسمبر 2026)

تمت مراجعة أرشيف المصدر v0.9.0 وملف مضيف الحاسوب التجريبي v0.9.1-pre. أضيفت روابط التنزيل الرسمية المباشرة لملفات v0.9.0 في قسم PS5 داخل الصفحة. لم تُرفع ملفات المضيف التجريبية أو الحمولات إلى GitHub Pages. الأرشيف المرفق لا يحتوي على محتويات Git submodules اللازمة لإعادة البناء؛ نجحت ثلاثة اختبارات محلية، بينما تعذر إكمال اختبارات البناء/التحميل التي تعتمد على تلك المستودعات الفرعية. اجتاز ملف Python فحص الصياغة فقط. لم يتم اختبار التثبيت أو كسر الحماية على جهاز فعلي. التفاصيل والبصمات الرقمية في [PS5-AUTOLOADER-REVIEW.md](PS5-AUTOLOADER-REVIEW.md).
