# 🛡️ DIPOL Platform v3.0

Sistema Estratégico de Capacitación — Dirección de Inteligencia Policial

## Stack

- **Frontend**: Next.js 14 + React + Tailwind CSS + Recharts
- **Backend**: Next.js API Routes + Prisma ORM
- **Base de datos**: PostgreSQL (tu instancia existente)
- **Auth**: bcrypt + JWT (access + refresh tokens)
- **Reportes**: ExcelJS (xlsx) + @react-pdf/renderer (certificados)

## Inicio rápido

### 1. Clonar e instalar

```bash
git clone <tu-repo>
cd dipol-platform
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env.local
```

Editar `.env.local` con TU conexión PostgreSQL:

```env
DATABASE_URL="postgresql://tu_usuario:tu_password@tu_host:5432/tu_base"
JWT_SECRET="genera_con_openssl_rand_hex_64"
JWT_REFRESH_SECRET="genera_otro_con_openssl_rand_hex_64"
```

### 3. Crear la base de datos

```bash
# Generar el cliente Prisma
npm run db:generate

# Crear las tablas (migración)
npm run db:migrate

# Poblar con módulos, preguntas y usuario admin
npm run db:seed
```

> ⚠️ El seed automáticamente migra datos de tu tabla `calificaciones` existente.

### 4. Iniciar en desarrollo

```bash
npm run dev
```

Abrir http://localhost:3000

### 5. Credenciales iniciales

| Rol | Usuario | Contraseña |
|-----|---------|------------|
| Admin | `jsantos` | `Inteligencia2026` |
| Demo | `demo.agente` | `ESTUDIANTE2026` |

## Estructura del proyecto

```
├── prisma/
│   ├── schema.prisma      ← Modelo de datos completo
│   ├── seed.ts             ← Datos iniciales + migración
│   └── migrations/         ← Historial de cambios BD
├── src/
│   ├── app/
│   │   └── api/
│   │       ├── auth/       ← Login, logout, refresh JWT
│   │       ├── exams/      ← Iniciar examen, submit respuestas
│   │       ├── grades/     ← Calificaciones (agente + admin)
│   │       ├── reports/    ← Generación Excel
│   │       ├── admin/users ← CRUD de usuarios
│   │       └── health/     ← Health check
│   ├── lib/
│   │   ├── auth.ts         ← bcrypt, JWT, RBAC, rate limiting
│   │   └── prisma.ts       ← Cliente BD singleton
│   └── middleware.ts       ← Protección de rutas
├── .env.example
├── next.config.js          ← Headers de seguridad
└── package.json
```

## API Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/auth` | No | Login → JWT + refresh cookie |
| PUT | `/api/auth` | No | Refresh token |
| DELETE | `/api/auth` | No | Logout |
| POST | `/api/exams` | Agent+ | Iniciar examen (preguntas aleatorias) |
| PUT | `/api/exams` | Agent+ | Enviar respuestas → nota |
| GET | `/api/grades` | Agent+ | Mis notas / Admin: todas las notas + analytics |
| GET | `/api/reports?format=xlsx` | Admin | Descargar reporte Excel |
| GET | `/api/admin/users` | Admin | Listar usuarios |
| POST | `/api/admin/users` | Admin | Crear usuario |
| PUT | `/api/admin/users` | Admin | Editar usuario |
| GET | `/api/health` | No | Estado del sistema |

## Funcionalidades de seguridad

- **Passwords**: bcrypt con 12 rounds (nunca texto plano)
- **Rate limiting**: 5 intentos fallidos → bloqueo 15 min
- **JWT**: Access token 8h + Refresh token 7 días (httpOnly cookie)
- **RBAC**: 3 roles (admin, instructor, agente)
- **Anti-trampa**: Timer, detección de cambio de pestaña, logging de IP
- **Pool aleatorio**: 10-12 preguntas por módulo, examen toma 5 random
- **Audit log**: Toda acción queda registrada
- **Headers**: X-Frame-Options, X-Content-Type-Options, CORS

## Deploy a producción

### Opción A: Vercel (recomendado)

```bash
npm i -g vercel
vercel
# Configurar DATABASE_URL y JWT secrets en el dashboard de Vercel
vercel env add DATABASE_URL
vercel env add JWT_SECRET
```

### Opción B: Railway

```bash
# Conectar repo GitHub → Railway auto-detecta Next.js
# Agregar variables de entorno en el dashboard
```

### Opción C: Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npx prisma generate && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Migrar datos existentes

El seed (`npm run db:seed`) automáticamente busca la tabla `calificaciones` de tu app Streamlit y migra:

1. Crea usuarios a partir de los nombres de `funcionario`
2. Mapea las notas existentes a la nueva tabla `grades`
3. Preserva fechas originales

Si la tabla no existe, el seed continúa normalmente.

## Reporte Excel

El admin puede descargar un Excel con 4 hojas:

1. **Resumen por Agente**: Nombre, unidad, nota por módulo, promedio, estado
2. **Detalle por Módulo**: Evaluados, promedio, aprobados, tiempo promedio
3. **Datos Completos**: Cada evaluación con IP, tiempo, cambios de pestaña
4. **Alertas**: Notas bajas + detecciones anti-trampa

## Certificado automático

Se genera automáticamente cuando un agente:
- Completa los 7 módulos
- Tiene nota ≥ 70% en todos

Incluye código de verificación único.
