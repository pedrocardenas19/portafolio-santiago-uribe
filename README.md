# Portafolio Santiago Uribe Jímenez

Portafolio profesional desarrollado con Next.js 14 y Tailwind CSS, con un diseño sobrio, minimalista y gótico.

## 🎨 Características

- **Diseño gótico minimalista**: Paleta de colores oscura con acentos sepia
- **Totalmente responsive**: Optimizado para móviles, tablets y desktop
- **Optimización de imágenes**: Next.js Image para carga rápida
- **SEO optimizado**: Metadata y Open Graph configurados
- **Preparado para Vercel**: Deploy en un clic

## 📂 Estructura del Proyecto

```
portafolio_uribe/
├── app/
│   ├── components/
│   │   ├── Header.js       # Navegación principal
│   │   └── Footer.js       # Pie de página con contacto
│   ├── cortometrajes/      # Galería de Opus Magnum
│   ├── cuentos/            # Cuentos con PDFs
│   ├── guiones/            # Guiones con PDFs
│   ├── dibujo/             # Galería de dibujos
│   ├── sobre-mi/           # Información personal y CV
│   ├── layout.js           # Layout principal
│   ├── page.js             # Página de inicio
│   └── globals.css         # Estilos globales Tailwind
├── public/
│   ├── cortometrajes/      # Imágenes de Opus Magnum
│   ├── dibujo/             # Imágenes de dibujos
│   ├── cuentos/            # PDFs de cuentos
│   ├── guiones/            # PDFs de guiones
│   └── sobre-mi/           # Foto y documentos personales
├── tailwind.config.js      # Configuración Tailwind
├── next.config.js          # Configuración Next.js
└── package.json
```

## 🚀 Instalación y Uso

### Requisitos previos
- Node.js 18.x o superior
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install
```

### Desarrollo local

```bash
# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Build de producción

```bash
# Crear build optimizado
npm run build

# Iniciar servidor de producción
npm start
```

## 🌐 Deploy en Vercel

### Opción 1: Deploy desde GitHub

1. Sube tu código a un repositorio de GitHub
2. Visita [vercel.com](https://vercel.com)
3. Haz clic en "New Project"
4. Importa tu repositorio
5. Vercel detectará automáticamente Next.js
6. Haz clic en "Deploy"

### Opción 2: Deploy desde CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Configuración de dominio

Una vez desplegado en Vercel, puedes:
- Usar el dominio gratuito `.vercel.app`
- Conectar tu dominio personalizado desde el dashboard de Vercel

## 🎨 Personalización de Estilos

Los colores y estilos se configuran en `tailwind.config.js`:

```js
colors: {
  gothic: {
    darkest: '#0a0a0a',    // Fondo principal
    darker: '#141414',      // Fondo de tarjetas
    dark: '#1a1a1a',        // Fondos secundarios
    mid: '#2a2a2a',         // Bordes
    accent: '#8b7355',      // Color de acento
    accentDark: '#6b5644',  // Acento oscuro
    text: '#e8e6e3',        // Texto principal
    textMuted: '#9a9a9a',   // Texto secundario
  }
}
```

## 📝 Contenido

El portafolio muestra el trabajo de Santiago Uribe Jímenez:

- **Cortometrajes**: Opus Magnum (12 imágenes)
- **Cuentos**: 3 narrativas en PDF
- **Guiones**: 2 guiones cinematográficos
- **Dibujo**: 10 obras visuales
- **Sobre Mí**: Información personal, contacto y CV

## 📧 Contacto

- **Email**: uribes332@gmail.com
- **Teléfono**: +57 310 458 4439

## 📄 Licencia

© 2026 Santiago Uribe Jímenez. Todos los derechos reservados.

---

Desarrollado con ❤️ usando Next.js y Tailwind CSS
