import * as Localization from 'expo-localization';
import i18next from 'i18next'; // غير الاسم هنا لـ i18next لتجنب التعارض
import { initReactI18next } from 'react-i18next';
import ar from './ar.json';
import en from './en.json';

const resources = {
    en: { translation: en },
    ar: { translation: ar },
};

// استخدام i18next مباشرة بدل i18n
i18next
    .use(initReactI18next)
    .init({
        resources,
        lng: Localization.getLocales()[0].languageCode ?? 'ar',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18next;