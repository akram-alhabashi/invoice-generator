# PDF Invoice & Quote Generator | مولّد الفواتير وعروض الأسعار

A fast, lightweight, mobile-first web tool for small businesses and freelancers to create, customize, and print clean A4 PDF invoices and price quotes directly from the browser.

> **بالعربية:** أداة ويب سريعة وخفيفة تتيح لأصحاب المشاريع الصغيرة والمستقلين إنشاء وتخصيص وطباعة فواتير وعروض أسعار احترافية بمقاس A4 (PDF) مباشرة من الجوال أو الكمبيوتر مع حفظ محلي تلقائي.

---

## Key Features | أبرز المميزات

- **Dual Mode:** Switch instantly between Sales Invoice (`فاتورة مبيعات`) and Price Quote (`عرض سعر`).
- **Live Preview & Clean A4 Print:** Real-time preview with dedicated `@media print` styling that hides editing controls automatically.
- **Multi-Currency & Auto-Calculation:** Supports YER, SAR, and USD with automatic subtotals, clamped percentage discounts (`0–100%`), and grand totals.
- **Local Persistence & Backups:** Auto-saves progress in `LocalStorage`, plus one-click `JSON` backup export and validated import.
- **Easy Client Customization:** Centralized frozen `CONFIG` object in `app.js` and `:root` CSS variables in `style.css`.

---

## Tech Stack | التقنيات المستخدمة

- `HTML5` (Semantic RTL layout & accessibility labels)
- `CSS3` (Mobile-First Grid/Flexbox + `@page` A4 print styles)
- `Vanilla JavaScript` (Modular functions, DOM-safe `textContent`, `LocalStorage`, `JSON` export/import)

---

## Live Demo | المعاينة الحية

- **Live App:** *(سيُضاف رابط Vercel فور النشر)*

---

## Quick Customization | التخصيص السريع لأي نشاط تجاري

1. Open `app.js` and edit the `CONFIG` object (business name, tagline, contact details, footer).
2. Open `style.css` and adjust `:root` color variables to match the client's brand.
3. Open `index.html` directly in any browser or deploy statically on Vercel / GitHub Pages.