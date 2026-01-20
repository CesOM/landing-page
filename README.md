# Nexus - Landing Page

Una landing page moderna y atractiva construida con Next.js 14, TypeScript, Tailwind CSS y Framer Motion.

## 🚀 Características

- **Diseño Moderno**: Estética dark mode con acentos vibrantes en naranja y cyan
- **Animaciones Fluidas**: Transiciones y animaciones con Framer Motion
- **Totalmente Responsive**: Optimizado para todos los dispositivos
- **Componentes Reutilizables**: Arquitectura modular y mantenible
- **Tipografía Premium**: Fuentes Clash Display y Satoshi de Fontshare
- **Efectos Visuales**: Gradientes, glows, grid patterns y más

## 📦 Tecnologías

- [Next.js 14](https://nextjs.org/) - Framework de React
- [TypeScript](https://www.typescriptlang.org/) - Tipado estático
- [Tailwind CSS](https://tailwindcss.com/) - Estilos utility-first
- [Framer Motion](https://www.framer.com/motion/) - Animaciones
- [Lucide React](https://lucide.dev/) - Iconos

## 🛠️ Instalación

1. **Instala las dependencias:**

```bash
npm install
```

2. **Ejecuta el servidor de desarrollo:**

```bash
npm run dev
```

3. **Abre [http://localhost:3000](http://localhost:3000) en tu navegador.**

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── globals.css    # Estilos globales
│   ├── layout.tsx     # Layout principal
│   └── page.tsx       # Página principal
└── components/
    ├── Navbar.tsx     # Navegación
    ├── Hero.tsx       # Sección hero
    ├── Services.tsx   # Servicios
    ├── Projects.tsx   # Portfolio
    ├── About.tsx      # Sobre nosotros
    ├── Testimonials.tsx # Testimonios
    ├── Contact.tsx    # Formulario de contacto
    └── Footer.tsx     # Pie de página
```

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `tailwind.config.ts`:

- `primary`: Naranja (color principal de marca)
- `dark`: Escala de grises oscuros
- `accent`: Colores de acento (cyan, violet, emerald)

### Fuentes

Las fuentes se cargan desde Fontshare en `globals.css`. Puedes cambiarlas modificando el import y las variables CSS.

## 📝 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run start` - Servidor de producción
- `npm run lint` - Linting con ESLint

## 📄 Licencia

MIT
