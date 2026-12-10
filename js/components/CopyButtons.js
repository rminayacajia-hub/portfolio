import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — conectar los botones [data-copy].
 *
 * DIP: recibe un clipboard y un notifier (abstracciones); no sabe CÓMO
 * se copia ni CÓMO se notifica. Se pueden sustituir ambos sin tocar
 * este componente — y se puede testear inyectando dobles.
 * ISP: exige las interfaces más pequeñas posibles:
 *   clipboard.copy(text) → Promise<boolean>, notifier.show(message).
 */
export class CopyButtons extends Component {
  /** @type {HTMLElement[]} */ #buttons;
  #clipboard;
  #notifier;
  /** @type {Array<[HTMLElement, EventListener]>} */ #handlers = [];

  /**
   * @param {HTMLElement[]} buttons elementos [data-copy]
   * @param {{copy: (text: string) => Promise<boolean>}} clipboard
   * @param {{show: (message: string) => void}} notifier
   */
  constructor(buttons, clipboard, notifier) {
    super();
    this.#buttons = buttons;
    this.#clipboard = clipboard;
    this.#notifier = notifier;
  }

  init() {
    for (const button of this.#buttons) {
      const handler = async () => {
        const value = button.dataset.copy;
        const ok = await this.#clipboard.copy(value);
        this.#notifier.show(ok ? `📋 Copiado: ${value}` : "No se pudo copiar 😅");
      };
      button.addEventListener("click", handler);
      this.#handlers.push([button, handler]);
    }
  }

  destroy() {
    for (const [button, handler] of this.#handlers) {
      button.removeEventListener("click", handler);
    }
  }
}
