# PDF Invoice & Quote Generator | مولّد الفواتير وعروض الأسعار

A fast, lightweight, mobile-first web tool for small businesses and freelancers to create, customize, and print clean A4 PDF invoices and price quotes directly from the browser.

> **بالعربية:** أداة ويب سريعة وخفيفة تتيح لأصحاب المشاريع الصغيرة والمستقلين إنشاء وتخصيص وطباعة فواتير وعروض أسعار احترافية بمقاس A4 (PDF) مباشرة من الجوال أو الكمبيوتر مع حفظ محلي تلقائي.

---

## Live Demo | المعاينة الحية

- **Live App:** [https://invoice-generator-delta-pink.vercel.app](https://invoice-generator-delta-pink.vercel.app)

---

## Key Features | أبرز المميزات

- **Dual Mode:** Switch instantly between Sales Invoice (`فاتورة مبيعات`) and Price Quote (`عرض سعر`).
- **Live Preview & Clean A4 Print:** Side-by-side desktop preview with `@page { size: A4; }` and `@media print` styling that hides editing controls automatically.
- **Multi-Currency & Auto-Calculation:** Supports YER, SAR, and USD with automatic subtotals, clamped percentage discounts (`0–100%`), auto-incrementing document numbers, and grand totals.
- **Local Persistence & Backups:** Auto-saves the current document in `LocalStorage`, plus one-click `JSON` backup export and validated import (`sanitizeState`).
- **Easy Client Customization:** Centralized frozen `CONFIG` object in `app.js` and `:root` CSS variables in `style.css`.

---

## Tech Stack | التقنيات المستخدمة

- `HTML5` (Semantic RTL layout & `aria-label` accessibility support)
- `CSS3` (Mobile-First Grid/Flexbox + `@page` A4 print styles)
- `Vanilla JavaScript` (Modular functions, DOM-safe `textContent`, `LocalStorage`, validated `JSON` export/import)

---

## Quick Customization | التخصيص السريع لأي نشاط تجاري

1. Open `app.js` and edit the `CONFIG` object (business name, tagline, contact details, footer).
2. Open `style.css` and adjust `:root` color variables to match the client's brand.
3. Run locally via a dev server (such as VS Code Live Server) or deploy statically on Vercel.