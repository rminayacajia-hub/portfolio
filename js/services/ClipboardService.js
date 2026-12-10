/**
 * SRP: única responsabilidad — copiar texto al portapapeles.
 * Encapsula la API moderna (navigator.clipboard) y el fallback legado
 * (textarea + execCommand) para que NINGÚN componente tenga que conocer
 * esos detalles.
 *
 * ISP: una sola operación: copy(text) → boolean (¿tuvo éxito?).
 */
export class ClipboardService {
  /**
   * @param {string} text
   * @returns {Promise<boolean>}
   */
  async copy(text) {
    const clipboard = globalThis.navigator?.clipboard;
    if (clipboard?.writeText) {
      try {
        await clipboard.writeText(text);
        return true;
      } catch {
        /* el navegador denegó el acceso: probar el método legado */
      }
    }
    return this.#legacyCopy(text);
  }

  /** @param {string} text */
  #legacyCopy(text) {
    const document = globalThis.document;
    if (!document) return false;
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }
}
