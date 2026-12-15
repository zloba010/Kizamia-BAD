/* complaint.js */

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function complaintNumber() {
  const n = Math.floor(Math.random() * 90000) + 10000;
  return "ЖБ-" + n + "/АБ";
}

function formatDate() {
  const d = new Date();
  const pad = x => String(x).padStart(2, "0");
  return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear();
}

function formatTime() {
  const d = new Date();
  const pad = x => String(x).padStart(2, "0");
  return pad(d.getHours()) + ":" + pad(d.getMinutes());
}

// Инициализация: объединяем базовые и пользовательские шаблоны
let templates = StorageManager.mergeTemplates(TEMPLATES, StorageManager.getTemplates());

function populateCategories() {
  const select = document.getElementById("category");
  const cats = templates.complaint.categories;
  for (const key in cats) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = cats[key].title;
    select.appendChild(option);
  }
}

function generateComplaint() {
  const catKey = document.getElementById("category").value;
  const cat = templates.complaint.categories[catKey];
  const intensity = parseInt(document.getElementById("intensity").value, 10);
  const details = document.getElementById("details").value.trim();

  const fact = pickRandom(cat.facts);
  let text = "БЮРО АБСУРДНЫХ ДОКУМЕНТОВ\nОТДЕЛ БЫТОВОЙ НЕГОДОВАНИЙ\n\n";
  text += "ЖАЛОБА № " + complaintNumber() + "\n";
  text += "Тема: " + cat.title + "\n";
  text += "Уровень негодования: " + intensity + "/10";

  if (intensity >= 9) text += " (экспертный, составлен с трясущимися руками)";
  else if (intensity >= 7) text += " (высокий, с внутренним гулом)";
  else if (intensity >= 4) text += " (рабочий, бытовой)";
  else text += " (сдержанный, на грани великодушия)";

  text += "\n\n";
  text += pickRandom(templates.complaint.openings) + "\n\n";

  const intro = pickRandom(templates.complaint.frames)
    .replace("{TIME}", formatTime())
    .replace("{FACT}", fact);
  text += intro + "\n\n";

  if (details) {
    text += pickRandom(templates.complaint.details).replace("{DETAIL}", details) + "\n\n";
  }

  if (intensity >= 8) {
    text += "Дополнительно сообщаю, что ситуация повторяется с периодичностью, которую я бы охарактеризовала как «наглую».\n\n";
  }

  text += pickRandom(templates.complaint.demands) + "\n\n";
  text += pickRandom(templates.complaint.closings) + "\n\n";
  text += "Дата составления: " + formatDate() + "\n";
  text += pickRandom(templates.complaint.notes);

  return text;
}

let currentText = "";

function showComplaint() {
  currentText = generateComplaint();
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
  a.download = "жалоба_" + Date.now() + ".txt";
  a.click();
  URL.revokeObjectURL(url);
}

function saveCustomCategory() {
  const key = document.getElementById("customCatKey").value.trim();
  const name = document.getElementById("customCatName").value.trim();
  const fact = document.getElementById("customCatFact").value.trim();
  const status = document.getElementById("customStatus");

  if (!key || !name || !fact) {
    status.textContent = "❌ Заполните все поля!";
    status.style.color = "#f472b6";
    return;
  }

  StorageManager.addCategory('complaint', key, {
    title: name,
    facts: [fact]
  });

  // Обновляем глобальные шаблоны и выпадающий список
  templates = StorageManager.mergeTemplates(TEMPLATES, StorageManager.getTemplates());
  const select = document.getElementById("category");
  select.innerHTML = ''; // Очистить
  populateCategories();
  
  status.textContent = "✅ Категория сохранена!";
  status.style.color = "#a78bfa";
  
  // Очистить поля
  document.getElementById("customCatKey").value = '';
  document.getElementById("customCatName").value = '';
  document.getElementById("customCatFact").value = '';
}

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("intensity");
  const label = document.getElementById("intensityValue");
  slider.addEventListener("input", () => {
    label.textContent = slider.value;
  });

  populateCategories();

  document.getElementById("generateBtn").addEventListener("click", showComplaint);
  document.getElementById("copyBtn").addEventListener("click", copyText);
  document.getElementById("downloadBtn").addEventListener("click", downloadText);
  document.getElementById("printBtn").addEventListener("click", () => window.print());
  document.getElementById("againBtn").addEventListener("click", showComplaint);
  document.getElementById("saveCustomBtn").addEventListener("click", saveCustomCategory);
});
