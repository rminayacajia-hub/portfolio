import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — animar la escritura/ borrado de frases
 * en la línea de máquina de escribir del hero.
 *
 * OCP: frases y velocidades llegan por opciones; se cambia su conducta
 * editando config.js, no esta clase.
 */
export class Typewriter extends Component {
  /** @type {HTMLElement} */ #el;
  #options;
  #phraseIndex = 0;
  #charIndex = 0;
  #deleting = false;
  /** @type {number|null} */ #timer = null;

  /**
   * @param {HTMLElement} element span donde se pinta el texto
   * @param {{phrases: string[], typeSpeed?: number, deleteSpeed?: number,
   *          pauseTime?: number, restartDelay?: number}} options
   */
  constructor(element, options) {
    super();
    this.#el = element;
    this.#options = {
      typeSpeed: 55,
      deleteSpeed: 26,
      pauseTime: 1900,
      restartDelay: 350,
      ...options,
    };
  }

  init() {
    this.#tick();
  }

  destroy() {
    clearTimeout(this.#timer);
  }

  #tick() {
    const { phrases, typeSpeed, deleteSpeed, pauseTime, restartDelay } = this.#options;
    if (!phrases?.length) return;
    const phrase = phrases[this.#phraseIndex];

    if (!this.#deleting) {
      this.#charIndex += 1;
      this.#el.textContent = phrase.slice(0, this.#charIndex);
      if (this.#charIndex === phrase.length) {
        this.#deleting = true;
        this.#timer = setTimeout(() => this.#tick(), pauseTime);
        return;
      }
      this.#timer = setTimeout(() => this.#tick(), typeSpeed);
      return;
    }

    this.#charIndex -= 1;
    this.#el.textContent = phrase.slice(0, this.#charIndex);
    if (this.#charIndex === 0) {
      this.#deleting = false;
      this.#phraseIndex = (this.#phraseIndex + 1) % phrases.length;
      this.#timer = setTimeout(() => this.#tick(), restartDelay);
      return;
    }
    this.#timer = setTimeout(() => this.#tick(), deleteSpeed);
  }
}
