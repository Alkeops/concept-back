import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { isProduction } from '@/shared/base.constants';
import { translateResources } from '@/prototype/i18n/resources';

const defaultLanguage = isProduction
  ? { fallbackLng: 'es' as const }
  : { lng: 'es' as const, fallbackLng: 'es' as const };

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    ...defaultLanguage,
    debug: !isProduction,
    interpolation: { escapeValue: false },
    resources: translateResources
  });

export default i18n;
