/* storage.js — управление пользовательскими шаблонами */

const StorageManager = {
  key: 'absurd_bureau_templates',

  getTemplates() {
    const stored = localStorage.getItem(this.key);
    return stored ? JSON.parse(stored) : {};
  },

  saveTemplates(custom) {
    localStorage.setItem(this.key, JSON.stringify(custom));
  },

  mergeTemplates(base, custom) {
    // Глубокое слияние: пользовательские данные перезаписывают базовые
    // Сначала клонируем базу, чтобы не мутировать оригинал
    const baseClone = JSON.parse(JSON.stringify(base));
    
    // Рекурсивное слияние
    function merge(target, source) {
      for (const key in source) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
          if (!target[key]) target[key] = {};
          merge(target[key], source[key]);
        } else {
          target[key] = source[key];
        }
      }
      return target;
    }

    return merge(baseClone, custom);
  },

  addCategory(type, categoryKey, categoryData) {
    const custom = this.getTemplates();
    if (!custom[type]) custom[type] = {};
    if (!custom[type].categories) custom[type].categories = {};
    custom[type].categories[categoryKey] = categoryData;
    this.saveTemplates(custom);
  },

  addPhrase(type, section, phrase) {
    const custom = this.getTemplates();
    if (!custom[type]) custom[type] = {};
    
    // ИСПРАВЛЕНИЕ ЗДЕСЬ: убрана лишняя точка с запятой и добавлена проверка на массив
    if (!custom[type][section]) {
      custom[type][section] = ;
    }
    
    custom[type][section].push(phrase);
    this.saveTemplates(custom);
  }
};
