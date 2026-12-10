/**
 * SRP: única responsabilidad — componer y abrir enlaces mailto:.
 *
 * DIP: el ContactForm depende de un "mailer" con send(data), no de esta
 * clase concreta. Mañana se puede sustituir por un FormspreeMailer o un
 * EmailJsMailer con la misma firma y el formulario NO cambia.
 * ISP: la interfaz esperada por el consumidor es mínima: send(data).
 */
export class MailtoMailer {
  /** @type {string} */ #email;

  /** @param {string} email destino */
  constructor(email) {
    this.#email = email;
  }

  /**
   * @param {{name: string, email: string, message: string}} data
   * @returns {string} url mailto: lista para navegar
   */
  compose({ name, email, message }) {
    const subject = encodeURIComponent(`Contacto desde el portafolio — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    return `mailto:${this.#email}?subject=${subject}&body=${body}`;
  }

  /** @param {{name: string, email: string, message: string}} data */
  send(data) {
    globalThis.location.href = this.compose(data);
  }
}
