/**
 * Configuración central de todo el sitio.
 *
 * Principio OCP (Abierto/Cerrado): para cambiar textos, velocidades,
 * umbrales o el email de contacto se edita AQUÍ; ningún componente
 * necesita modificarse. Cada componente recibe su porción de config
 * y tiene defaults, así se puede ampliar sin tocar código.
 */
export const CONFIG = {
  /** Email destino del formulario de contacto (mailto:). */
  contactEmail: "r.minaya.cajia@gmail.com",

  typewriter: {
    phrases: [
      "Ingeniero en Desarrollo de Software 🎓",
      "Desarrollador Full-stack 🧩",
      "Angular · .NET · PHP · Python · Kotlin 🚀",
      "QA & Security mindset 🛡️",
    ],
    typeSpeed: 55,
    deleteSpeed: 26,
    pauseTime: 1900,
    restartDelay: 350,
  },

  toast: {
    duration: 2800,
  },

  navbar: {
    scrollThreshold: 30,
  },

  backToTop: {
    showAfter: 600,
  },

  reveal: {
    threshold: 0.12,
  },

  counters: {
    duration: 1200,
    threshold: 0.5,
  },

  scrollSpy: {
    rootMargin: "-40% 0px -55% 0px",
  },

  /** Secciones enlazadas por la barra de navegación. */
  sectionIds: ["inicio", "sobre-mi", "skills", "proyectos", "contacto"],
};
