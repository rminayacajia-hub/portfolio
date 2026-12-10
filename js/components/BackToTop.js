import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — mostrar/ocultar el botón "volver arriba"
 * y realizar el scroll al inicio cuando se pulsa.
 */
export class BackToTop extends Component {
  /** @type {HTMLElement} */ #button;
  #showAfter;
  #onScroll;
  #onClick;

  /**
   * @param {HTMLElement} button
   * @param {{showAfter?: number}} [options]
   */
  constructor(button, options = {}) {
    super();
    this.#button = button;
    this.#showAfter = options.showAfter ?? 600;
    this.#onScroll = () => {
      this.#button.classList.toggle("show", globalThis.scrollY > this.#showAfter);
    };
    this.#onClick = () => globalThis.scrollTo({ top: 0, behavior: "smooth" });
  }

  init() {
    globalThis.addEventListener("scroll", this.#onScroll, { passive: true });
    this.#button.addEventListener("click", this.#onClick);
    this.#onScroll();
  }

  destroy() {
    globalThis.removeEventListener("scroll", this.#onScroll);
    this.#button.removeEventListener("click", this.#onClick);
  }
}
