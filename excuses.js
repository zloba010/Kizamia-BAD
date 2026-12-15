/* excuses.js */

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Инициализация шаблонов
let templates = StorageManager.mergeTemplates(TEMPLATES, StorageManager.getTemplates());

function generateExcuse() {
  const styleKey = document.getElementById("style").value;
  const detail = document.getElementById("extraDetail").value.trim();
  const style = templates.excuses.styles[styleKey];

  let text = "БЮРО АБСУРДНЫХ ДОКУМЕНТОВ\nОТДЕЛ ОФИЦИАЛЬНЫХ ОТМАЗОК\n\n";
  text += "СЛУЖЕБНАЯ ЗАПИСКА № " + Math.floor(Math.random() * 90000) + "\n\n";
  
  text += pickRandom(style.prefixes) + "\n\n";
  
  if (detail) {
    text += "Дополнительно сообщаю: " + detail + "\n\n";
  }
  
  text += pickRandom(style.middles) + "\n\n";
  text += pickRandom(style.suffixes) + "\n\n";
  
  text += "Дата: " + new Date().toLocaleDateString("ru-RU") + "\n";
  text += "Подпись: (неразборчиво)";

  return text;
}

function saveCustomPhrase() {
  const styleKey = document.getElementById("customStyle").value;
  const part = document.getElementById("customPart").value;
  const phrase = document.getElementById("customPhrase").value.trim();
  const status = document.getElementById("customStatus");

  if (!phrase) {
    status.textContent = "❌ Введите текст фразы!";
    status.style.color = "#f472b6";
    return;
  }

  StorageManager.addPhrase('excuses', styleKey, phrase); // Упрощенно: добавляем в массив стиля
  
  // Пересчитываем шаблоны
  templates = StorageManager.mergeTemplates(TEMPLATES, StorageManager.getTemplates());
  
  status.textContent = "✅ Фраза сохранена!";
  status.style.color = "#a78bfa";
  document.getElementById("customPhrase").value = '';
}

let currentText = "";

function showExcuse() {
  currentText = generateExcuse();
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
  a.download = "otmazka_" + Date.now() + ".txt";
  a.click();
  URL.revokeObjectURL(url);
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("generateBtn").addEventListener("click", showExcuse);
  document.getElementById("copyBtn").addEventListener("click", copyText);
  document.getElementById("downloadBtn").addEventListener("click", downloadText);
  document.getElementById("printBtn").addEventListener("click", () => window.print());
  document.getElementById("againBtn").addEventListener("click", showExcuse);
  document.getElementById("saveCustomBtn").addEventListener("click", saveCustomPhrase);
});
