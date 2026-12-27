// 1) إعدادات النشاط التجاري (يقابل const struct في C++ — عدّله لكل عميل خلال دقيقة)
const CONFIG = Object.freeze({
  appName: "مولّد الفواتير وعروض الأسعار",
  subtitle: "أنشئ فاتورة احترافية واطبعها كملف PDF في ثوانٍ",
  businessName: "أكرم لتطوير حلول الويب",
  businessTagline: "تطوير تطبيقات وأدوات ويب عملية للأعمال",
  businessContact: "صنعاء، اليمن | البريد: akramanwar4321@gmail.com",
  sheetFooter: "شكراً لتعاملكم معنا — تم إنشاء المستند إلكترونياً",
  brandOwner: "Akram Anwar Al-Habashi",
  storageKey: "akram_invoice_generator_v1"
});

const VALID_DOC_TYPES = ["فاتورة مبيعات", "عرض سعر"];
const VALID_CURRENCIES = ["ر.ي", "ر.س", "$"];

// 2) الحالة الحالية للمستند (يقابل struct Invoice يحتوي على مصفوفة بنود)
let state = getDefaultState();

function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function clampDiscount(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.min(100, Math.max(0, num));
}

function getNextDocNumber(currentNumber) {
  const match = String(currentNumber || "").match(/^(.*?)(\d+)$/);
  if (!match) return "INV-1001";
  const prefix = match[1];
  const nextNum = String(Number(match[2]) + 1).padStart(match[2].length, "0");
  return `${prefix}${nextNum}`;
}

function getDefaultState(docNumber = "INV-1001") {
  return {
    docType: "فاتورة مبيعات",
    docNumber,
    docDate: getTodayISO(),
    currency: "ر.ي",
    clientName: "",
    clientPhone: "",
    discountRate: 0,
    notes: "",
    items: []
  };
}

// 3) التحقق من صحة البيانات وتنظيفها (للحماية من الملفات أو القيم التالفة)
function sanitizeState(raw) {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.items)) {
    return null;
  }

  const cleanItems = [];
  for (let i = 0; i < raw.items.length; i++) {
    const item = raw.items[i];
    if (!item || typeof item !== "object") continue;

    const name = typeof item.name === "string" ? item.name.trim() : "";
    const qty = Number(item.qty);
    const price = Number(item.price);

    if (!name || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(price) || price < 0) {
      continue;
    }

    cleanItems.push({
      id: typeof item.id === "string" && item.id.trim() ? item.id : `${Date.now()}-${i}`,
      name,
      qty,
      price
    });
  }

  return {
    docType: VALID_DOC_TYPES.includes(raw.docType) ? raw.docType : "فاتورة مبيعات",
    docNumber: typeof raw.docNumber === "string" && raw.docNumber.trim() ? raw.docNumber.trim() : "INV-1001",
    docDate: typeof raw.docDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.docDate) ? raw.docDate : getTodayISO(),
    currency: VALID_CURRENCIES.includes(raw.currency) ? raw.currency : "ر.ي",
    clientName: typeof raw.clientName === "string" ? raw.clientName : "",
    clientPhone: typeof raw.clientPhone === "string" ? raw.clientPhone : "",
    discountRate: clampDiscount(raw.discountRate),
    notes: typeof raw.notes === "string" ? raw.notes : "",
    items: cleanItems
  };
}

// 4) التخزين المحلي (LocalStorage)
function loadState() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (!raw) return getDefaultState();
    const cleaned = sanitizeState(JSON.parse(raw));
    return cleaned || getDefaultState();
  } catch (err) {
    console.error("فشل قراءة البيانات المحفوظة:", err);
    return getDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
  } catch (err) {
    console.error("فشل حفظ البيانات محلياً:", err);
  }
}

// 5) دوال الحساب والتنسيق (منطق نقي معزول عن الواجهة)
function calculateTotals(items, discountRate) {
  let subtotal = 0;
  for (let i = 0; i < items.length; i++) {
    subtotal += items[i].qty * items[i].price;
  }
  const safeRate = clampDiscount(discountRate);
  const discountAmount = subtotal * (safeRate / 100);
  const grandTotal = subtotal - discountAmount;

  return { subtotal, discountRate: safeRate, discountAmount, grandTotal };
}

function formatMoney(amount, currency) {
  const formatted = Number(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
  return `${formatted} ${currency}`;
}

// 6) دوال عرض البيانات في الواجهة (DOM Rendering الآمن عبر textContent)
function renderBusinessIdentity() {
  document.title = CONFIG.appName;
  document.getElementById("app-title").textContent = CONFIG.appName;
  document.getElementById("app-subtitle").textContent = CONFIG.subtitle;
  document.getElementById("biz-name").textContent = CONFIG.businessName;
  document.getElementById("biz-tagline").textContent = CONFIG.businessTagline;
  document.getElementById("biz-contact").textContent = CONFIG.businessContact;
  document.getElementById("sheet-footer-text").textContent = CONFIG.sheetFooter;
  document.getElementById("footer-text").textContent = `© ${new Date().getFullYear()} ${CONFIG.brandOwner}`;
}

function syncFormWithState() {
  document.getElementById("doc-type").value = state.docType;
  document.getElementById("doc-number").value = state.docNumber;
  document.getElementById("doc-date").value = state.docDate;
  document.getElementById("doc-currency").value = state.currency;
  document.getElementById("client-name").value = state.clientName;
  document.getElementById("client-phone").value = state.clientPhone;
  document.getElementById("doc-discount").value = state.discountRate;
  document.getElementById("doc-notes").value = state.notes;
}

function renderItemsTable() {
  const tbody = document.getElementById("items-tbody");
  tbody.textContent = "";

  if (state.items.length === 0) {
    const emptyTr = document.createElement("tr");
    emptyTr.className = "empty-row no-print";
    const emptyTd = document.createElement("td");
    emptyTd.colSpan = 6;
    emptyTd.textContent = "لم تتم إضافة بنود بعد. أضف أول بند من النموذج أعلاه.";
    emptyTr.appendChild(emptyTd);
    tbody.appendChild(emptyTr);
    return;
  }

  state.items.forEach((item, index) => {
    const tr = document.createElement("tr");
    const lineTotal = item.qty * item.price;

    const cells = [
      String(index + 1),
      item.name,
      String(item.qty),
      formatMoney(item.price, state.currency),
      formatMoney(lineTotal, state.currency)
    ];

    cells.forEach((text) => {
      const td = document.createElement("td");
      td.textContent = text;
      tr.appendChild(td);
    });

    const actionTd = document.createElement("td");
    actionTd.className = "no-print";
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-delete";
    delBtn.textContent = "حذف";
    delBtn.dataset.itemId = item.id;
    actionTd.appendChild(delBtn);
    tr.appendChild(actionTd);

    tbody.appendChild(tr);
  });
}

function renderInvoicePreview() {
  document.getElementById("preview-type").textContent = state.docType;
  document.getElementById("preview-number").textContent = state.docNumber || "—";
  document.getElementById("preview-date").textContent = state.docDate || "—";
  document.getElementById("preview-client-name").textContent = state.clientName.trim() || "عميل نقدي";
  document.getElementById("preview-client-phone").textContent = state.clientPhone.trim() || "—";
  document.getElementById("preview-notes").textContent = state.notes.trim() || "—";

  renderItemsTable();

  const totals = calculateTotals(state.items, state.discountRate);
  document.getElementById("preview-subtotal").textContent = formatMoney(totals.subtotal, state.currency);
  document.getElementById("preview-discount-rate").textContent = String(totals.discountRate);
  document.getElementById("preview-discount-amount").textContent = formatMoney(totals.discountAmount, state.currency);
  document.getElementById("preview-grand-total").textContent = formatMoney(totals.grandTotal, state.currency);
}

// 7) عمليات إدارة البنود والنسخ الاحتياطي
function addItem(name, qty, price) {
  const newItem = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    name: name.trim(),
    qty: Number(qty),
    price: Number(price)
  };
  state.items.push(newItem);
  saveState();
  renderInvoicePreview();
}

function deleteItem(itemId) {
  state.items = state.items.filter((item) => item.id !== itemId);
  saveState();
  renderInvoicePreview();
}

function exportBackupJson() {
  const dataStr = JSON.stringify(state, null, 2);
  const blob = new Blob([dataStr], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${state.docNumber || "invoice"}-${getTodayISO()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function importBackupJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const cleaned = sanitizeState(JSON.parse(event.target.result));
      if (!cleaned) {
        alert("ملف النسخة الاحتياطية غير صالح.");
        return;
      }
      state = cleaned;
      saveState();
      syncFormWithState();
      renderInvoicePreview();
    } catch (err) {
      console.error("خطأ أثناء استيراد النسخة:", err);
      alert("تعذر قراءة الملف. تأكد أنه ملف JSON صحيح.");
    }
  };
  reader.readAsText(file);
}

function resetInvoice() {
  const confirmed = confirm("هل تريد تفريغ البيانات وبدء فاتورة جديدة؟");
  if (!confirmed) return;
  const nextNumber = getNextDocNumber(state.docNumber);
  state = getDefaultState(nextNumber);
  saveState();
  syncFormWithState();
  renderInvoicePreview();
}

// 8) ربط الأحداث ونقطة البداية (تشبه main() في C++)
function bindEvents() {
  const fieldMap = [
    ["doc-type", "docType"],
    ["doc-number", "docNumber"],
    ["doc-date", "docDate"],
    ["doc-currency", "currency"],
    ["client-name", "clientName"],
    ["client-phone", "clientPhone"],
    ["doc-discount", "discountRate"],
    ["doc-notes", "notes"]
  ];

  fieldMap.forEach(([elementId, stateKey]) => {
    const el = document.getElementById(elementId);
    el.addEventListener("input", (event) => {
      if (stateKey === "discountRate") {
        const clamped = clampDiscount(event.target.value);
        state.discountRate = clamped;
        if (event.target.value !== "" && Number(event.target.value) !== clamped) {
          event.target.value = String(clamped);
        }
      } else {
        state[stateKey] = event.target.value;
      }
      saveState();
      renderInvoicePreview();
    });
  });

  const itemForm = document.getElementById("item-form");
  itemForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("item-name");
    const qtyInput = document.getElementById("item-qty");
    const priceInput = document.getElementById("item-price");

    const name = nameInput.value.trim();
    const qty = Number(qtyInput.value);
    const price = Number(priceInput.value);

    if (!name || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(price) || price < 0) {
      return;
    }

    addItem(name, qty, price);
    itemForm.reset();
    qtyInput.value = "1";
    nameInput.focus();
  });

  document.getElementById("items-tbody").addEventListener("click", (event) => {
    const btn = event.target.closest(".btn-delete");
    if (!btn) return;
    deleteItem(btn.dataset.itemId);
  });

  document.getElementById("btn-print").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btn-export-json").addEventListener("click", exportBackupJson);

  document.getElementById("input-import-json").addEventListener("change", (event) => {
    importBackupJson(event.target.files[0]);
    event.target.value = "";
  });

  document.getElementById("btn-reset").addEventListener("click", resetInvoice);
}

function initApp() {
  state = loadState();
  renderBusinessIdentity();
  syncFormWithState();
  renderInvoicePreview();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", initApp);