# 🏛️ Arquitectura SOLID — Portafolio Rafael Minaya

Refactor del portafolio original (un `index.html` monolítico con CSS y JS inline)
a una estructura modular donde **cada archivo y cada clase tiene una única
responsabilidad**, aplicando los 5 principios SOLID.

El sitio se ve y se comporta **exactamente igual**; lo que cambió es el código.

## 📁 Estructura

```
portfolio/
├── index.html                 ← SOLO marcado (cero estilos, cero scripts)
├── css/
│   └── styles.css             ← SOLO presentación (con índice comentado)
├── js/
│   ├── main.js                ← RAÍZ DE COMPOSICIÓN: arma y arranca todo
│   ├── config.js              ← TODOS los textos, velocidades y umbrales
│   ├── core/
│   │   ├── Component.js       ← contrato base: init() / destroy()
│   │   └── App.js             ← orquestador de ciclo de vida
│   ├── services/
│   │   ├── ToastNotifier.js   ← mostrar notificaciones
│   │   ├── ClipboardService.js→ copiar al portapapeles (con fallback)
│   │   └── MailtoMailer.js    ← componer/abrir enlaces mailto:
│   └── components/            ← 11 componentes, 1 responsabilidad c/u
│       ├── Typewriter.js      ├── Marquee.js
│       ├── Navbar.js          ├── MobileMenu.js
│       ├── ScrollSpy.js       ├── ScrollReveal.js
│       ├── CounterAnimator.js ├── BackToTop.js
│       ├── CopyButtons.js     ├── ContactForm.js
│       └── FooterYear.js
├── tests/
│   └── smoke.mjs              ← prueba de humo (node tests/smoke.mjs)
└── assets/                    ← ilustraciones
```

## 🧭 Principios aplicados

### S — Single Responsibility Principle (el protagonista)
> *"Una clase debe tener una sola razón para cambiar."*

| Módulo | Responsabilidad única |
|---|---|
| `index.html` / `styles.css` / `js/` | marcado / presentación / comportamiento |
| `Typewriter` | escribir y borrar frases |
| `Marquee` | duplicar el contenido de la cinta |
| `Navbar` | estado con scroll de la barra |
| `MobileMenu` | abrir/cerrar menú móvil (+ aria) |
| `ScrollSpy` | marcar el enlace de la sección visible |
| `ScrollReveal` | revelar elementos al entrar al viewport |
| `CounterAnimator` | animar números 0 → N |
| `BackToTop` | botón volver arriba |
| `CopyButtons` | conectar botones `[data-copy]` |
| `ContactForm` | leer el formulario y delegar |
| `FooterYear` | imprimir el año |
| `ToastNotifier` | notificar |
| `ClipboardService` | copiar |
| `MailtoMailer` | enviar por mailto |
| `App` | ciclo de vida |
| `config.js` | datos de configuración |

Antes: el `if` gigante del IIFE mezclaba 10 comportamientos; si querías
cambiar el contador, arriesgabas romper el menú. Ahora: cada cambio toca
**un archivo**.

### O — Open/Closed
`config.js` + opciones por constructor: se cambian frases, velocidades y
umbrales **sin modificar** ninguna clase. Componentes nuevos se agregan
con `app.register(...)`; `App.js` no se toca.

### L — Liskov Substitution
`core/Component.js` define el contrato `init()/destroy()`. El `App` guarda
`Component`s abstractos y puede arrancar/detener cualquiera — desde un
`Typewriter` hasta un doble de prueba — sin distinguir tipos.

### I — Interface Segregation
Ningún componente depende de interfaces "gordas":
- `notifier` solo necesita `show(message)`
- `clipboard` solo necesita `copy(text) → ok`
- `mailer` solo necesita `send(data)`

`CounterAnimator` puede recibir un notifier o no: no está forzado a métodos
que no usa.

### D — Dependency Inversion
Los componentes **reciben** sus dependencias (inyección por constructor);
ninguno instancia servicios por su cuenta. El único lugar que conoce clases
concretas es `main.js` (raíz de composición).

Ejemplo práctico: para pasar de `mailto:` a Formspree, se crea
`FormspreeMailer` con `send(data)` y se cambia **una línea** en `main.js`.
`ContactForm` no se entera. Lo mismo con `ClipboardService` →
`WebShareService` para `CopyButtons`.

## ▶️ Cómo ejecutar

```bash
# sirve el sitio (los ES modules requieren HTTP, no file://)
python3 -m http.server 8000     # o: npm start

# prueba de humo sin dependencias
node tests/smoke.mjs            # o: npm test
```

Publicable directo en GitHub Pages / Netlify / Vercel: es un sitio estático.

## 🧪 Bonus: SOLID = testeable

`tests/smoke.mjs` prueba 8 comportamientos con un DOM simulado de ~20 líneas,
**sin navegador ni librerías** — algo imposible con el IIFE original, donde
todo dependía del `document` global. Esa es la ganancia real del refactor.
