/* cat.js */

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function reportNumber() {
  const n = Math.floor(Math.random() * 9000) + 1000;
  return "КОТ-" + n + "/2026";
}

function formatDate() {
  const d = new Date();
  const pad = x => String(x).padStart(2, "0");
  return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear();
}

function catTitle() {
  const titles = StorageManager.mergeTemplates(TEMPLATES, StorageManager.getTemplates()).cat.titles;
  return pickRandom(titles);
}

// Инициализация шаблонов
let templates = StorageManager.mergeTemplates(TEMPLATES, StorageManager.getTemplates());

function populateDocs() {
  const select = document.getElementById("docType");
  const docs = templates.cat.docs;
  for (const key in docs) {
    const option = document.createElement("option");
    option.value = key;
    // Берем заголовок и обрезаем, если слишком длинный
    option.textContent = docs[key].title.length > 30 ? docs[key].title.substring(0, 27) + "..." : docs[key].title;
    select.appendChild(option);
  }
}

function generateCatDoc() {
  const name = document.getElementById("catName").value.trim() || "Кот без имени";
  const type = document.getElementById("docType").value;
  const doc = templates.cat.docs[type];

  let text = "КИЗАМИЯ БЮРО АБСУРДНЫХ ДОКУМЕНТОВ\nКАНЦЕЛЯРИЯ ЕГО ПУШНОСТИ\n\n";
  text += doc.title + "\n";
  text += "От: " + catTitle() + " " + name + "\n";
  text += "Исх. №: " + reportNumber() + "\n";
  text += "Дата: " + formatDate() + "\n\n";

  text += pickRandom(doc.bodies) + "\n\n";
  text += pickRandom(doc.footers) + "\n\n";
  text += "— Примечание бюро: документ проверен на соответствие кошачьей логике. Логика безупречна.";

  return text;
}

function saveCustomDoc() {
  const key = document.getElementById("customDocKey").value.trim();
  const name = document.getElementById("customDocName").value.trim();
  const title = document.getElementById("customDocTitle").value.trim();
  const body = document.getElementById("customDocBody").value.trim();
  const footer = document.getElementById("customDocFooter").value.trim();
  const status = document.getElementById("customStatus");

  if (!key || !title || !body) {
    status.textContent = "❌ Заполните ключ, заголовок и текст!";
    status.style.color = "#f472b6";
    return;
  }

  // Формируем структуру как в config.js
  const newDoc = {
    title: title,
    bodies: [body],
    footers: [footer || "Подпись: (след лапы)"]
  };

  StorageManager.addCategory('cat', key, newDoc); // Используем addCategory для универсальности
  
  templates = StorageManager.mergeTemplates(TEMPLATES, StorageManager.getTemplates());
  
  const select = document.getElementById("docType");
  select.innerHTML = '';
  populateDocs();

  status.textContent = "✅ Документ сохранен!";
  status.style.color = "#a78bfa";
  
  // Очистка
  document.getElementById("customDocKey").value = '';
  document.getElementById("customDocName").value = '';
  document.getElementById("customDocTitle").value = '';
  document.getElementById("customDocBody").value = '';
  document.getElementById("customDocFooter").value = '';
}

let currentText = "";

function showCatDoc() {
  currentText = generateCatDoc();
  const paper = document.getElementById("paper");
  document.getElementById("docText").textContent = currentText;
  paper.classList.remove("hidden");
  document.getElementById("resultButtons").classList.remove("hidden");
  paper.scrollIntoView({ behavior: "smooth", block: "start" });
}

function copyText() {
  navigator.clipboard.writeText(currentText).then(() => {
    const btn = document.getElementById("copyBtn");
    const old = btn.textContent;
    btn.textContent = "✅ Скопировано!";
    setTimeout(() => (btn.textContent = old), 1500);
  });
}

function downloadText() {
  const blob = new Blob([currentText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "kot_" + Date.now() + ".txt";
  a.click();
  URL.revokeObjectURL(url);
}

document.addEventListener("DOMContentLoaded", () => {
  populateDocs();
  document.getElementById("generateBtn").addEventListener("click", showCatDoc);
  document.getElementById("copyBtn").addEventListener("click", copyText);
  document.getElementById("downloadBtn").addEventListener("click", downloadText);
  document.getElementById("printBtn").addEventListener("click", () => window.print());
  document.getElementById("againBtn").addEventListener("click", showCatDoc);
  document.getElementById("saveCustomBtn").addEventListener("click", saveCustomDoc);
});
