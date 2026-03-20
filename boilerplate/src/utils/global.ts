import es_ES from 'antd/locale/es_ES';
import en_US from 'antd/locale/en_US';
import pt_BR from 'antd/locale/pt_BR';

export const getLocale = (language: string) => {
  const locales: Record<string, any> = {
    es: es_ES,
    en: en_US,
    'pt-BR': pt_BR
  };
  return locales[language] ?? es_ES;
};
