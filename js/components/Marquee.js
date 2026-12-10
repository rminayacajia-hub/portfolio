import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — preparar el marquee para loop infinito
 * (duplica el contenido una sola vez; la animación pura vive en CSS).
 */
export class Marquee extends Component {
  /** @type {HTMLElement} */ #el;
  #duplicated = false;

  /** @param {HTMLElement} element contenedor .marquee */
  constructor(element) {
    super();
    this.#el = element;
  }

  init() {
    if (this.#duplicated) return;
    this.#el.innerHTML += this.#el.innerHTML;
    this.#duplicated = true;
  }
}
