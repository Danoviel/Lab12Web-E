# TechSolutions — Sistema de Gestión de Cursos

Aplicación web para gestionar **cursos tecnológicos**. Muestra un catálogo de
cursos con componentes reutilizables, un dashboard con estadísticas y una API
para listar y registrar cursos.

Proyecto desarrollado para el **Laboratorio 12 — Desarrollo Web**.

## 🧰 Tecnologías

| Herramienta      | Para qué se usa                                  |
| ---------------- | ------------------------------------------------ |
| **Next.js 16**   | Framework de React (App Router) + API Routes     |
| **React 19**     | Librería de interfaz                             |
| **TypeScript**   | Tipado estático                                  |
| **Tailwind CSS 4** | Estilos y diseño responsive                    |
| **shadcn/ui**    | Componentes de UI (Card, Button, Badge, Tabs)    |
| **lucide-react** | Íconos                                           |

## ✨ Qué incluye

### 1. Componentes reutilizables (`src/components/`)
- **`CourseCard`** — tarjeta de curso con imagen, nombre, descripción,
  categoría, estado y botón "Ver Detalles". Recibe los datos por `props`.
- **`StatusBadge`** — etiqueta de estado con color semántico:
  `Activo` (verde), `En Progreso` (ámbar), `Finalizado` (gris).
- **`ActionButton`** — botón con variantes `primary` / `secondary` y estados
  `disabled` y `loading` (muestra un spinner).

### 2. Página de cursos responsive — `/courses`
Catálogo con 6 cursos en un **grid responsive**:
1 columna en móvil, 2 en tablet y 3 en escritorio. Estilizado con Tailwind CSS.

### 3. Dashboard — `/dashboard`
Construido con componentes de **shadcn/ui** (`Card`, `Button`, `Badge`,
`Tabs`). Muestra:
- Total de cursos · Cursos activos · En progreso · Finalizados.
- Un listado filtrable por estado mediante pestañas (Tabs).

### 4. API Routes — `/api/courses`
| Método | Ruta            | Descripción              | Código |
| ------ | --------------- | ------------------------ | ------ |
| `GET`  | `/api/courses`  | Lista todos los cursos   | `200`  |
| `POST` | `/api/courses`  | Registra un nuevo curso  | `201`  |

## 📂 Estructura del proyecto

```
src/
├── app/
│   ├── api/courses/route.ts   # API Routes (GET y POST)
│   ├── courses/page.tsx       # Página /courses
│   ├── dashboard/page.tsx     # Página /dashboard
│   ├── layout.tsx             # Layout raíz (fuentes, metadata)
│   └── page.tsx               # Página de inicio
├── components/
│   ├── CourseCard.tsx         # Componente reutilizable
│   ├── StatusBadge.tsx        # Componente reutilizable
│   ├── ActionButton.tsx       # Componente reutilizable
│   ├── DashboardView.tsx      # Lógica/UI del dashboard (cliente)
│   └── ui/                    # Componentes de shadcn/ui
└── lib/
    └── courses.ts             # Tipos + datos de cursos (en memoria)
```

---

## 🚀 Cómo ejecutarlo en tu máquina (paso a paso)

### Requisito previo (todos los sistemas)
Tener instalado **Node.js 18 o superior**. Verifícalo con:

```bash
node -v
```

Si no lo tienes, descárgalo desde 👉 https://nodejs.org (versión LTS).

---

### 🍎 macOS

```bash
# 1. Clonar el repositorio
git clone https://github.com/Danoviel/Lab12Web-E.git

# 2. Entrar a la carpeta
cd Lab12Web-E

# 3. Instalar dependencias
npm install

# 4. Arrancar el servidor de desarrollo
npm run dev
```

Luego abre 👉 **http://localhost:3000** en tu navegador.

> ¿No tienes `git`? En Mac se instala solo al ejecutar `git` la primera vez, o
> con `brew install git` si usas Homebrew.

---

### 🪟 Windows

Usa **PowerShell** o **CMD** (o la terminal de VS Code):

```powershell
# 1. Clonar el repositorio
git clone https://github.com/Danoviel/Lab12Web-E.git

# 2. Entrar a la carpeta
cd Lab12Web-E

# 3. Instalar dependencias
npm install

# 4. Arrancar el servidor de desarrollo
npm run dev
```

Luego abre 👉 **http://localhost:3000** en tu navegador.

> Necesitas **Git para Windows** (https://git-scm.com/download/win) y
> **Node.js** instalados.

---

### 🐧 Linux (Ubuntu / Debian)

```bash
# (si no tienes Node y git)
sudo apt update && sudo apt install -y nodejs npm git

# 1. Clonar el repositorio
git clone https://github.com/Danoviel/Lab12Web-E.git

# 2. Entrar a la carpeta
cd Lab12Web-E

# 3. Instalar dependencias
npm install

# 4. Arrancar el servidor de desarrollo
npm run dev
```

Luego abre 👉 **http://localhost:3000** en tu navegador.

---

### Páginas disponibles una vez corriendo

| Ruta         | URL                                  |
| ------------ | ------------------------------------ |
| Inicio       | http://localhost:3000                |
| Cursos       | http://localhost:3000/courses        |
| Dashboard    | http://localhost:3000/dashboard      |
| API (GET)    | http://localhost:3000/api/courses    |

---

## 🧪 Probar la API

### GET — listar cursos
Solo abre en el navegador:
```
http://localhost:3000/api/courses
```
O por terminal:
```bash
curl http://localhost:3000/api/courses
```

### POST — registrar un curso
El POST necesita una herramienta (curl, Postman o Thunder Client):

```bash
curl -X POST http://localhost:3000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"nombre":"React Avanzado","categoria":"Frontend","duracion":40}'
```

**Estructura del body:**
```json
{
  "nombre": "React Avanzado",
  "categoria": "Frontend",
  "duracion": 40
}
```
Campos opcionales: `descripcion`, `imagen`, `estado`
(`activo` | `en-progreso` | `finalizado`).

---

## 📸 Evidencias

### `/courses` — Escritorio
![Cursos en escritorio](docs/courses-desktop.png)

### `/courses` — Móvil (responsive)
![Cursos en móvil](docs/courses-mobile.png)

### `/dashboard`
![Dashboard](docs/dashboard-desktop.png)

---

## 📝 Notas

- Los cursos se guardan **en memoria** (`src/lib/courses.ts`). Al reiniciar el
  servidor, la lista vuelve a los 6 cursos iniciales. (En una app real esto
  sería una base de datos como PostgreSQL).
- Las imágenes se cargan desde Unsplash (configurado en `next.config.ts`).
