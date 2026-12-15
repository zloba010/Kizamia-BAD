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
    return JSON.parse(JSON.stringify({ ...base, ...custom }));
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
    if (!custom[type][section]) custom[type][section] = ;
    custom[type][section].push(phrase);
    this.saveTemplates(custom);
  }
};
