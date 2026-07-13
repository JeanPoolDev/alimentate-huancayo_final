# AliménTate Huancayo

Plataforma web que conecta donantes de alimentos (mercados, restaurantes, supermercados,
panaderías) con receptores (comedores populares, albergues, organizaciones sociales) en
Huancayo, Junín, para reducir el desperdicio de alimentos y combatir la inseguridad
alimentaria.

Ver el spec técnico completo en [`../trabajo-final.md`](../trabajo-final.md).

## Stack

- **Frontend**: React 18 + React Router v6 + Tailwind CSS 3 + Vite
- **Backend**: Node.js + Express 4 + Sequelize 6 (MySQL 8 / MariaDB)
- **Auth**: JWT + bcrypt
- **Testing**: Jest + Supertest (backend), Vitest (frontend)

## Puesta en marcha

### 1. Base de datos

Necesitas una instancia de MySQL 8.0 o MariaDB 10.6+ corriendo localmente (o accesible por
red). Crea el usuario/credenciales que vas a usar y anótalas para el paso siguiente.

### 2. Backend

```bash
cd server
npm install
cp ../.env.example .env      # ya viene copiado; edita DB_USER, DB_PASSWORD, JWT_SECRET
npx sequelize-cli db:create
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
npm run dev                   # http://localhost:5000
```

Usuario admin sembrado por el seeder: `admin@alimentate.pe` / `admin123`.

### 3. Frontend

```bash
cd client
npm install
npm run dev                   # http://localhost:5173 (proxy a /api hacia :5000)
```

### 4. Testing

```bash
cd server && npm test   # Jest + Supertest (requiere DB_NAME_TEST accesible)
cd client && npm test   # Vitest
```

## Estado de esta instalación

Ya ejecutado en este entorno:
- `npm install` en `server/` y `client/` (dependencias instaladas y auditadas).
- `npm run build` del frontend (compila sin errores).
- Arranque de `server.js` y del dev server de Vite (ambos responden correctamente).

Pendiente porque requiere credenciales que no tengo (evité adivinar contraseñas de tu
MySQL local):
- `db:create` / `db:migrate` / `db:seed:all` — edita `server/.env` con tus credenciales
  reales de MySQL y ejecuta esos tres comandos.
- `npm test` en el backend — los 20 casos de la sección 13 del spec están escritos en
  `server/tests/*.test.js`, pero necesitan una base de datos de test alcanzable
  (`DB_NAME_TEST`).

## Notas de seguridad aplicadas

- Contraseñas con bcrypt (hook `beforeCreate`/`beforeUpdate` en el modelo `User`).
- JWT firmado con `JWT_SECRET`, expiración configurable.
- `helmet()` + `cors()` restringido a `CLIENT_URL`.
- `express-rate-limit` en `/api/auth/*` (5 intentos/min).
- Validación de entrada con `express-validator` en todas las rutas de escritura.
- Verificación de propiedad (dueño del alimento/solicitud) además del rol.
- Subida de archivos con Multer: solo JPEG/PNG, límite de 2MB.
- Dependencias auditadas (`npm audit fix --force` en el backend para resolver
  vulnerabilidades altas/críticas en `nodemailer`, `sequelize`/`lodash`/`validator`,
  `uuid`). Quedan 2 vulnerabilidades moderadas de `uuid` transitivas de Sequelize sin fix
  no-breaking disponible, y vulnerabilidades moderadas/críticas de `esbuild`/`vite` que
  solo afectan al servidor de desarrollo local (no al build de producción).
