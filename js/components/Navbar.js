import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — reflejar el estado del scroll en la barra
 * de navegación (fondo con blur + sombra al bajar).
 */
export class Navbar extends Component {
  /** @type {HTMLElement} */ #el;
  #threshold;
  #onScroll;

  /**
   * @param {HTMLElement} element header .nav
   * @param {{scrollThreshold?: number}} [options]
   */
  constructor(element, options = {}) {
    super();
    this.#el = element;
    this.#threshold = options.scrollThreshold ?? 30;
    this.#onScroll = () => {
      this.#el.classList.toggle("scrolled", globalThis.scrollY > this.#threshold);
    };
  }

  init() {
    globalThis.addEventListener("scroll", this.#onScroll, { passive: true });
    this.#onScroll();
  }

  destroy() {
    globalThis.removeEventListener("scroll", this.#onScroll);
  }
}
