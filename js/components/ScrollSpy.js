import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — marcar como activa la opción del menú
 * correspondiente a la sección visible (scrollspy).
 */
export class ScrollSpy extends Component {
  /** @type {HTMLElement[]} */ #links;
  /** @type {HTMLElement[]} */ #sections;
  #rootMargin;
  /** @type {IntersectionObserver|null} */ #observer = null;

  /**
   * @param {HTMLElement[]} links anclas de .nav-links
   * @param {HTMLElement[]} sections elementos de cada <section id>
   * @param {{rootMargin?: string}} [options]
   */
  constructor(links, sections, options = {}) {
    super();
    this.#links = links;
    this.#sections = sections;
    this.#rootMargin = options.rootMargin ?? "-40% 0px -55% 0px";
  }

  init() {
    const linkById = new Map(
      this.#links.map((a) => [a.getAttribute("href").slice(1), a])
    );
    this.#observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          this.#links.forEach((a) => a.classList.remove("active"));
          const link = linkById.get(entry.target.id);
          if (link && !link.classList.contains("nav-cta")) link.classList.add("active");
        }
      },
      { rootMargin: this.#rootMargin }
    );
    this.#sections.forEach((section) => this.#observer.observe(section));
  }

  destroy() {
    this.#observer?.disconnect();
  }
}
