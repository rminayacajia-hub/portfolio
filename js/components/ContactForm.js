import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — orquestar el formulario de contacto:
 * leer los campos y delegar el envío y la notificación.
 *
 * DIP: depende de un mailer (send) y un notifier (show) inyectados.
 * Cambiar mailto: por una API real = otra clase con send(); aquí nada se toca.
 */
export class ContactForm extends Component {
  /** @type {HTMLFormElement} */ #form;
  #mailer;
  #notifier;
  #onSubmit;

  /**
   * @param {HTMLFormElement} form
   * @param {{send: (data: object) => void}} mailer
   * @param {{show: (message: string) => void}} notifier
   */
  constructor(form, mailer, notifier) {
    super();
    this.#form = form;
    this.#mailer = mailer;
    this.#notifier = notifier;
    this.#onSubmit = (event) => {
      event.preventDefault();
      const data = new globalThis.FormData(this.#form);
      this.#mailer.send({
        name: String(data.get("name") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        message: String(data.get("message") ?? "").trim(),
      });
      this.#notifier.show("✉️ Abriendo tu app de correo…");
    };
  }

  init() {
    this.#form.addEventListener("submit", this.#onSubmit);
  }

  destroy() {
    this.#form.removeEventListener("submit", this.#onSubmit);
  }
}
