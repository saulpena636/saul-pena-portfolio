import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import esTranslation from './i18n/es.json';
import enTranslation from './i18n/en.json';

i18n
  .use(LanguageDetector) // Detecta el idioma del usuario
  .use(initReactI18next) // Pasa i18n a react-i18next
  .init({
    resources: {
      es: { translation: esTranslation },
      en: { translation: enTranslation },
    },
    fallbackLng: 'en', // Idioma por defecto si no detecta ninguno
    supportedLngs: ['es', 'en'],
    load: 'languageOnly',
    interpolation: {
      escapeValue: false, // React ya protege contra XSS
    },
  });

export default i18n;
