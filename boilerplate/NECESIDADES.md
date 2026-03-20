# Necesidades minimas para reemplazar `src/prototype`

Este documento define lo unico obligatorio para que el micro frontend funcione al reemplazar la carpeta `src/prototype`.

## Regla fija de nombre

- La carpeta siempre debe llamarse exactamente `prototype`.
- Ruta obligatoria: `src/prototype`.

## Contratos obligatorios

### 1) Export principal del prototype

`src/router.tsx` consume `@/prototype` como export por defecto.  
Por lo tanto, `src/prototype/index.tsx` (o su equivalente) debe exponer:

- `export default` de un componente React renderizable.

### 2) Recursos de i18n del prototype

`src/i18n/i18n.config.ts` consume `@/prototype/i18n/resources`.  
Por lo tanto, debe existir:

- Archivo: `src/prototype/i18n/resources.ts`
- Export nombrado: `transferMfeResources`
- Formato compatible con `i18next` (`Resource`).

## Libertad interna de la carpeta

Todo lo demas dentro de `src/prototype` se puede cambiar sin problema (rutas internas, paginas, servicios, layouts, constantes), siempre que los contratos anteriores se mantengan.

## Checklist rapido antes de reemplazar

- Existe `src/prototype`.
- `@/prototype` tiene `export default` de un componente React.
- Existe `src/prototype/i18n/resources.ts`.
- `resources.ts` exporta `transferMfeResources`.
