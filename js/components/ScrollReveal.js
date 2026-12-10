import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — revelar elementos .reveal cuando entran
 * en el viewport (animación de aparición; el efecto visual es CSS).
 */
export class ScrollReveal extends Component {
  /** @type {HTMLElement[]} */ #elements;
  #threshold;
  /** @type {IntersectionObserver|null} */ #observer = null;

  /**
   * @param {HTMLElement[]} elements
   * @param {{threshold?: number}} [options]
   */
  constructor(elements, options = {}) {
    super();
    this.#elements = elements;
    this.#threshold = options.threshold ?? 0.12;
  }

  init() {
    this.#observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("visible");
          this.#observer.unobserve(entry.target);
        }
      },
      { threshold: this.#threshold }
    );
    this.#elements.forEach((el) => this.#observer.observe(el));
  }

  destroy() {
    this.#observer?.disconnect();
  }
}
