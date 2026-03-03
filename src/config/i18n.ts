import ptGlobal from '../data/locales/pt/global.json';
import ptHome from '../data/locales/pt/pages/home.json';
import enGlobal from '../data/locales/en/global.json';
import enHome from '../data/locales/en/pages/home.json';

const dictionaries: Record<string, { global: any; home: any }> = {
    pt: { global: ptGlobal, home: ptHome },
    en: { global: enGlobal, home: enHome },
};

export function getDictionary(lang: string) {
    return dictionaries[lang] || dictionaries.pt;
}

export type Dictionary = typeof dictionaries['pt'];
