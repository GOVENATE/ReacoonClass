# ReacoonClass 🦝

Plataforma educativa integral diseñada para facilitar la enseñanza y aprendizaje en línea. Este monorepo contiene tres aplicaciones principales que trabajan en conjunto para crear una experiencia educativa completa.

## 📋 Estructura del Proyecto

### 🎓 **admin/** - Panel de Administración
Panel administrativo para gestionar usuarios, quizzes y reportes de la plataforma.
- **Framework:** React 18 + Vite
- **UI Components:** Radix UI
- **Estilos:** Tailwind CSS
- **Base de Datos:** Firebase
- **Características:**
  - Gestión de administradores y usuarios
  - Creación y edición de quizzes
  - Dashboard con analítica (gráficos estadísticos)
  - Generación de reportes
  - Sistema de autenticación

### 🌟 **app/** - Aplicación Principal / Landing Page
Aplicación de presentación y portal principal de la plataforma educativa.
- **Framework:** React 18 + Create React App
- **UI Components:** Componentes personalizados con Framer Motion
- **Estilos:** Tailwind CSS
- **Características:**
  - Landing page con presentación de la plataforma
  - Sección de características (DuoFeatures)
  - Testimonios de usuarios
  - Información de escuelas y asignaturas
  - Portal de donaciones
  - Políticas de privacidad
  - Sección de contacto

### 🎮 **Thiktreks/** - Aplicación de Aprendizaje para Niños
Plataforma de gamificación y aprendizaje interactivo para niños.
- **Framework:** React 18 + Vite
- **UI Components:** Radix UI
- **Estilos:** Tailwind CSS
- **Base de Datos:** Firebase
- **Características:**
  - Sistema de autenticación (login y registro)
  - Quizzes interactivos con gamificación
  - Sistema de logros y puntuaciones
  - Calendario de actividades
  - Perfil de usuario personalizable
  - Temas claro/oscuro
  - Notas y anotaciones
  - Sonidos de retroalimentación
  - Política de privacidad en modalidad

## 🚀 Instalación

### Requisitos Previos
- **Node.js** (v16 o superior)
- **npm** o **yarn**
- **Cuenta Firebase** con proyecto configurado

### Pasos de Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone <repository-url>
   cd ReacoonClass
   ```

2. **Instalar dependencias para cada aplicación:**
   ```bash
   # Admin
   cd admin
   npm install
   cd ..

   # App
   cd app
   npm install
   cd ..

   # Thiktreks
   cd Thiktreks
   npm install
   cd ..
   ```

3. **Configurar variables de entorno:**
   
   Crear archivos `.env` en cada carpeta (admin, app, Thiktreks):
   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

## 📦 Scripts Disponibles

### Admin
```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Construye para producción
npm run preview  # Previsualizaproducción localmente
```

### App
```bash
npm start        # Inicia servidor de desarrollo
npm run build    # Construye para producción
npm test         # Ejecuta pruebas
```

### Thiktreks
```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Construye para producción
npm run preview  # Previsualizaproducción localmente
```

## 🏗️ Estructura de Componentes

### Admin
```
admin/src/components/
├── admins/          # Gestión de administradores
├── dashboard/       # Paneles de estadísticas
├── layout/          # Componentes de diseño
├── quizzes/         # Gestión de quizzes
├── reports/         # Generación de reportes
├── ui/              # Componentes UI reutilizables
└── users/           # Gestión de usuarios
```

### App
```
app/src/components/
├── About.js         # Sección acerca de
├── ContactSection.js # Formulario de contacto
├── Cv.js            # Sección de CV
├── DuoFeatures.js   # Características principales
├── DuoCTA.js        # Call to action
├── DuoFooter.js     # Pie de página
├── DuoHero.js       # Sección hero
├── DuoNavbar.js     # Barra de navegación
├── Schools.js       # Información de escuelas
├── Subjects.js      # Asignaturas disponibles
└── Testimonials.js  # Testimonios de usuarios
```

### Thiktreks
```
Thiktreks/src/
├── components/      # Componentes reutilizables
├── context/         # Contextos globales (Auth, Theme)
├── data/            # Datos estáticos (quizzes, avatares)
├── guards/          # Rutas protegidas
├── pages/           # Páginas principales
└── services/        # Servicios (autenticación, API)
```

## 🔐 Autenticación

Todas las aplicaciones utilizan **Firebase Authentication**:
- Registro y login con email/contraseña
- Gestión segura de sesiones
- Protección de rutas privadas

## 🗄️ Base de Datos

**Firebase Firestore** para almacenamiento de datos:
- Usuarios y perfiles
- Quizzes y preguntas
- Logros y puntuaciones
- Reportes y analítica

## 🎨 Diseño UI

- **Radix UI**: Componentes accesibles y sin estilos
- **Tailwind CSS**: Framework de estilos utilitarios
- **Framer Motion**: Animaciones fluidas
- **Lucide React**: Iconografía consistente

## 👥 Contribuidores

Proyecto desarrollado como parte del curso **Frameworks y Arquitectura de Software**

## 📧 Soporte

Para reportar bugs o sugerencias, contactar a través de:
- Email: kalonso856@gmail.com
- Issues: Crear un issue en el repositorio

---

**Última actualización:** 2026
