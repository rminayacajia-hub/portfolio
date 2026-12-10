import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — estampar el año actual en el footer.
 * (Tan pequeño que casi da risa… y ESA es la idea del Principio de
 * Responsabilidad Única: una sola razón para cambiar.)
 */
export class FooterYear extends Component {
  /** @type {HTMLElement} */ #el;

  /** @param {HTMLElement} element span #year */
  constructor(element) {
    super();
    this.#el = element;
  }

  init() {
    this.#el.textContent = String(new Date().getFullYear());
  }
}
