/* storage.js — управление пользовательскими шаблонами */

const StorageManager = {
  key: 'absurd_bureau_templates',

  getTemplates: function () {
    try {
      const stored = localStorage.getItem(this.key);
      return stored ? JSON.parse(stored) : {};
    } catch (e) {
      return {};
    }
  },

  saveTemplates: function (custom) {
    localStorage.setItem(this.key, JSON.stringify(custom));
  },

  addCategory: function (type, categoryKey, categoryData) {
    const custom = this.getTemplates();
    if (!custom[type]) { custom[type] = {}; }
    if (!custom[type].categories) { custom[type].categories = {}; }
    custom[type].categories[categoryKey] = categoryData;
    this.saveTemplates(custom);
  },

  addPhrase: function (type, section, phrase) {
    const custom = this.getTemplates();
    if (!custom[type]) { custom[type] = {}; }
    if (!custom[type][section]) { custom[type][section] = []; }
    custom[type][section].push(phrase);
    this.saveTemplates(custom);
  },

  getCustom: function (type) {
    const custom = this.getTemplates();
    return (custom && custom[type]) ? custom[type] : {};
  }
};
