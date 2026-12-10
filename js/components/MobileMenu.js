import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — abrir/cerrar el menú móvil y mantener
 * coherente su estado de accesibilidad (aria-expanded).
 */
export class MobileMenu extends Component {
  /** @type {HTMLElement} */ #button;
  /** @type {HTMLElement} */ #menu;
  #onToggle;
  #onLinkClick;

  /**
   * @param {HTMLElement} button botón hamburguesa
   * @param {HTMLElement} menu lista .nav-links
   */
  constructor(button, menu) {
    super();
    this.#button = button;
    this.#menu = menu;
    this.#onToggle = () => {
      const open = this.#menu.classList.toggle("open");
      this.#button.classList.toggle("open", open);
      this.#button.setAttribute("aria-expanded", String(open));
    };
    this.#onLinkClick = (event) => {
      if (event.target.tagName === "A") this.#close();
    };
  }

  init() {
    this.#button.addEventListener("click", this.#onToggle);
    this.#menu.addEventListener("click", this.#onLinkClick);
  }

  destroy() {
    this.#button.removeEventListener("click", this.#onToggle);
    this.#menu.removeEventListener("click", this.#onLinkClick);
  }

  #close() {
    this.#menu.classList.remove("open");
    this.#button.classList.remove("open");
    this.#button.setAttribute("aria-expanded", "false");
  }
}
