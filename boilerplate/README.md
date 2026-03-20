# turbo-transfer-mfe-mf

Micro frontend de transferencias para el ecosistema Turbo de Rappi. Muestra la lista de órdenes de transferencia con su estado (nuevo, en tránsito, cerrada) y permite ver el detalle de productos de cada transferencia.

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm run start:local
# Abrir http://localhost:5173/dashbpara lisatar oard/transfer-mfe/transfers
```

En modo local, MSW (Mock Service Worker) intercepta todas las llamadas a la API y devuelve datos mock desde la carpeta `backend/`. No se necesitan tokens reales.

## Variables de entorno

Archivo `.env.development`:

| Variable | Descripción |
|----------|-------------|
| `REACT_APP_BASE_URL` | URL base de los microservicios |
| `REACT_APP_JWT` | JWT para autenticación (solo staging) |
| `REACT_APP_USER_TOKEN` | Token de usuario (solo staging) |

## Build de producción

```bash
npm run build
```

Genera un bundle IIFE en `build/static/js/bundle.js`.

## Integración con el host

El MF se monta como aplicación React estándar desde el `root` del contenedor.

Requiere que el contenedor inyecte `localStorage.app_storage` con la siguiente estructura:

```json
{
  "dataUser": {
    "id": 1,
    "name": "Usuario",
    "email": "user@rappi.com",
    "country_code": "CO",
    "permissions": ["SUPPLIER_ACCESS"],
    "suppliers": [1],
    "role": "Tech",
    "roleAuth0Id": "rol_xxx"
  },
  "tokenClaims": "jwt-token",
  "baseUrl": "https://microservices.rappi.com"
}
```

## Estructura del proyecto

```
transfer-mfe-mf/
├── src/
│   ├── main.tsx               # Entry point, MSW init
│   ├── App.tsx                # ConfigProvider + theme
│   ├── router.tsx             # React Router config
│   ├── pages/
│   │   ├── transfers.page.tsx # Lista de transferencias
│   │   └── product-list.page.tsx # Detalle de productos
│   ├── services/
│   │   ├── transfers/         # Hooks de transferencias
│   │   └── products/          # Hooks de productos
│   ├── mocks/                 # MSW handlers
│   └── i18n/                  # Traducciones (es, en, pt-BR)
├── backend/                   # Mock data JSON
└── build/                     # Output de producción
```
