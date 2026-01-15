// src/i18n.client.ts
'use client';

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';

if (!i18n.isInitialized) {
  i18n
    .use(HttpBackend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng: 'vi',
      supportedLngs: ['vi', 'en'],

      ns: ['common', 'course'],
      defaultNS: 'common',

      backend: { loadPath: '/locales/{{lng}}/{{ns}}.json' },

      detection: {
        order: ['querystring', 'localStorage', 'cookie', 'navigator', 'htmlTag'],
        caches: ['localStorage', 'cookie'],
      },

      interpolation: { escapeValue: false },
      react: { useSuspense: false },

      keySeparator: '.',
      nsSeparator: ':',
      returnEmptyString: false,
    });
}

export default i18n;
