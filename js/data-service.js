/**
 * طبقة جلب البيانات الموحدة (Data Service Layer)
 * في الإصدار الأول: تقرأ البيانات من SITE_DATA داخل data.js وتدعم اللغتين AR / EN.
 * في الإصدار الثاني: يتم تعديل هذه الدوال فقط لتقرأ من Cloud Firestore
 * دون الحاجة لتعديل كود الصفحات أو طريقة العرض.
 */

const LANG_STORAGE_KEY = "obsidian_lang";

const DataService = {
  getSavedLanguage() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) {
      // Fallback if localStorage is unavailable
    }
    return (typeof SITE_DATA !== "undefined" && SITE_DATA.brand.defaultLang) || "ar";
  },

  saveLanguage(lang) {
    if (lang !== "ar" && lang !== "en") return;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  },

  async getSiteData(lang = "ar") {
    if (typeof SITE_DATA === "undefined") {
      throw new Error("SITE_DATA is not loaded. Make sure data.js is included before data-service.js.");
    }
    const safeLang = lang === "en" ? "en" : "ar";
    const localized = SITE_DATA.translations[safeLang];
    return {
      brand: { ...SITE_DATA.brand, ...localized.brand },
      contact: SITE_DATA.contact,
      ...localized
    };
  },

  async getServices(lang = "ar") {
    const data = await this.getSiteData(lang);
    return data.services;
  },

  async getPricing(lang = "ar") {
    const data = await this.getSiteData(lang);
    return data.pricing;
  },

  async getPortfolio(lang = "ar") {
    const data = await this.getSiteData(lang);
    return data.portfolio;
  },

  async getContact() {
    if (typeof SITE_DATA === "undefined") {
      throw new Error("SITE_DATA is not loaded.");
    }
    return SITE_DATA.contact;
  }
};
