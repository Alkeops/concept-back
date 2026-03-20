export const MF_NAME = 'transfer-mfe';
export const MF_TRANSLATIONS_KEY = 'TURBO-TRANSFER-MFE-MF_TRANSLATIONS';
export const isProduction = import.meta.env.PROD;
export const isDevelopment = import.meta.env.DEV;

/** Ruta base del prototipo por defecto (solo para redirect del router del contenedor). */
export const DEFAULT_PROTOTYPE_ENTRY = 'transfer-mfe';

/** Prototipos disponibles para el menú del contenedor (path, label). */
export const PROTOTYPES = [
  { path: 'transfer-mfe', label: 'Transfer MFE' },
  { path: 'sp-metrics', label: 'SP Metrics' }
] as const;
