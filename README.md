# Portafolio Rafael Minaya 🚀

Portafolio personal de Rafael Minaya, Ingeniero en Desarrollo de Software. Un proyecto web moderno, seguro y optimizado construido con principios SOLID.

## 🏗️ Arquitectura

El portafolio sigue una arquitectura modular basada en los principios SOLID:

- **S** - Single Responsibility Principle: Cada archivo y clase tiene una única responsabilidad
- **O** - Open/Closed Principle: Extensible sin modificar código existente
- **L** - Liskov Substitution Principle: Componentes intercambiables
- **I** - Interface Segregation Principle: Interfaces específicas y pequeñas
- **D** - Dependency Inversion Principle: Dependencias de abstracciones

### Estructura del Proyecto

```
portfolio/
├── index.html                 # HTML semántico (sin estilos ni scripts)
├── css/
│   └── styles.css             # Estilos CSS con índice comentado
├── js/
│   ├── main.js                # Raíz de composición
│   ├── config.js              # Configuración centralizada
│   ├── contact-form-handler.js # Manejador seguro de formularios
│   ├── core/                  # Componentes base
│   │   ├── Component.js       # Contrato base: init() / destroy()
│   │   └── App.js             # Orquestador de ciclo de vida
│   ├── services/              # Servicios específicos
│   │   ├── ToastNotifier.js   # Notificaciones
│   │   ├── ClipboardService.js # Copiar al portapapeles
│   │   └── MailtoMailer.js    # Enlaces mailto:
│   └── components/            # 11 componentes UI
├── assets/                    # Recursos multimedia
├── server.js                  # Servidor Node.js seguro
├── .env                       # Variables de entorno
├── robots.txt                 # Configuración para robots
├── sitemap.xml               # Mapa del sitio
├── build.js                   # Script de build optimizado
└── .github/workflows/         # CI/CD con GitHub Actions
```

## 🔒 Seguridad

El portafolio implementa múltiples capas de seguridad:

### Frontend Security
- **Content Security Policy (CSP)**: Protección contra XSS
- **Validación de formularios**: En tiempo real y en el servidor
- **CSRF Protection**: Tokens CSRF en formularios
- **HTTPS**: Soporte para conexiones seguras
- **Input Sanitization**: Previnyendo inyección de código

### Backend Security
- **Helmet.js**: Headers de seguridad
- **Rate Limiting**: Protección contra DDoS
- **CORS Configurado**: Control de acceso cruzado
- **Validación de Entradas**: Expresiones regulares y schemas
- **Error Handling Seguro**: Sin泄露 información sensible

### Procedimientos de Seguridad
- Auditoría regular con `npm audit`
- Escaneo de configuración con AgentShield
- Pruebas automatizadas de seguridad
- Git ignore para archivos sensibles

## 🚀 Características

### Funcionalidades Principales
- ✅ Diseño responsive y moderno
- ✅ Animaciones suaves y micro-interacciones
- ✅ Formulario de contacto seguro
- ✅ Copiar al portapapeles con feedback
- ✅ Navegación suave con scroll spy
- ✅ Contador de habilidades animado
- ✅ Menú móvil responsive
- ✅ Botón de volver arriba
- ✅ SEO optimizado

### Tecnologías Utilizadas
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES Modules)
- **Backend**: Node.js, Express.js
- **Seguridad**: Helmet.js, Express-rate-limit, CORS
- **Build Tools**: Terser, CleanCSS
- **CI/CD**: GitHub Actions
- **Testing**: Pruebas de humo y seguridad

## 📦 Instalación y Ejecución

### Prerrequisitos
- Node.js 16+ (para el servidor)
- Python 3 (para el servidor de desarrollo)

### Desarrollo
1. Clona el repositorio:
```bash
git clone https://github.com/rminayacajia-hub/portfolio.git
cd portfolio
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor de desarrollo:
```bash
# Servidor simple (solo frontend)
npm start

# Servidor con backend (formularios)
npm run start:server

# Desarrollo con recarga automática
npm run dev
```

### Build y Producción
1. Construye los recursos optimizados:
```bash
npm run build
```

2. Despliega a GitHub Pages:
```bash
npm run deploy
```

## 🧪 Testing

### Pruebas de Seguridad
```bash
# Auditoría de dependencias
npm run security

# Escaneo de configuración
npx ecc-agentshield scan

# Pruebas de humo
npm test
```

### Pruebas de Calidad
```bash
# Linting
npm run lint

# Pruebas de integración
npm run test
```

## 📊 Performance

El portafolio está optimizado para:

- ⚡ Tiempo de carga < 2 segundos
- 🎯 Puntuación 100/100 en Lighthouse
- 📱 Compatibilidad total con móviles
- 🔍 SEO optimizado
- ♿ Accesibilidad WCAG 2.1 AA

## 🔗 Enlaces

- **Live Demo**: [https://rminayacajia-hub.github.io/portfolio](https://rminayacajia-hub.github.io/portfolio)
- **GitHub**: [https://github.com/rminayacajia-hub/portfolio](https://github.com/rminayacajia-hub/portfolio)
- **LinkedIn**: [https://www.linkedin.com/in/rafael-minaya-cajia](https://www.linkedin.com/in/rafael-minaya-cajia)
- **Email**: r.minaya.cajia@gmail.com

## 🤝 Contribución

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea tu rama de características (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Reconocimientos

- Inspirado en los principios SOLID de Robert C. Martin
- Basado en la arquitectura de componentes de React
- Seguridad basada en OWASP Top 10
- SEO siguiendo las mejores prácticas de Google

---

**Desarrollado con ❤️ por Rafael Minaya**