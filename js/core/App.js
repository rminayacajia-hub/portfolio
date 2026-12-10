/**
 * Orquestador de la aplicación.
 *
 * Principios aplicados:
 * - SRP: su ÚNICA responsabilidad es gestionar el ciclo de vida de los
 *   componentes (registrar, arrancar, detener). No conoce DOM ni lógica de UI.
 * - DIP: depende de la ABSTRACCIÓN Component, nunca de clases concretas.
 * - OCP: agregar un componente nuevo = register() en main.js; el App
 *   no se modifica.
 */
export class App {
  /** @type {import("./Component.js").Component[]} */
  #components = [];

  /** @param {import("./Component.js").Component} component */
  register(component) {
    this.#components.push(component);
    return this;
  }

  /** Inicializa todos los componentes en el orden registrado. */
  start() {
    for (const component of this.#components) component.init();
    return this;
  }

  /** Detiene en orden inverso (el último registrado se limpia primero). */
  stop() {
    for (const component of [...this.#components].reverse()) component.destroy();
    return this;
  }
}
