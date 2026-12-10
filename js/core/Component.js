export class Component {
  /**
   * CONTRATO BASE de todos los componentes de UI.
   *
   * Principios aplicados:
   * - LSP (Sustitución de Liskov): cualquier componente puede sustituir a otro
   *   en el App sin que el orquestador se entere: todos respetan init()/destroy().
   * - ISP (Segregación de Interfaces): la "interfaz" es mínima — solo lo que el
   *   orquestador necesita. Nada de métodos que los componentes no usarían.
   */

  /** @throws si una subclase no define su comportamiento. */
  init() {
    throw new Error(`${this.constructor.name}: debe implementar init()`);
  }

  /** Libera listeners/timers. Opcional: el default no hace nada. */
  destroy() {}
}
