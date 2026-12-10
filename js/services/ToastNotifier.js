/**
 * SRP: única responsabilidad — mostrar notificaciones transitorias (toasts).
 * No sabe quién la llama, ni qué se copió, ni qué envió el formulario.
 *
 * ISP: expone una sola operación: show(message).
 * Su ciclo de vida (timer interno) vive en destroy(), cumpliendo el
 * contrato de Component (LSP) para poder ser registrada por el App.
 */
export class ToastNotifier {
  /** @type {HTMLElement} */ #element;
  /** @type {number} */ #duration;
  /** @type {number|null} */ #timer = null;

  /**
   * @param {HTMLElement} element elemento con la clase .toast
   * @param {{duration?: number}} [options]
   */
  constructor(element, options = {}) {
    this.#element = element;
    this.#duration = options.duration ?? 2800;
  }

  /** @param {string} message */
  show(message) {
    this.#element.textContent = message;
    this.#element.classList.add("show");
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => this.#element.classList.remove("show"), this.#duration);
  }

  destroy() {
    clearTimeout(this.#timer);
  }
}
