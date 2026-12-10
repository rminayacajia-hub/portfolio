import { Component } from "../core/Component.js";

/**
 * SRP: única responsabilidad — animar contadores numéricos (0 → data-count)
 * cuando el elemento se vuelve visible.
 */
export class CounterAnimator extends Component {
  /** @type {HTMLElement[]} */ #elements;
  #duration;
  #threshold;
  /** @type {IntersectionObserver|null} */ #observer = null;
  /** @type {Set<number>} */ #frames = new Set();

  /**
   * @param {HTMLElement[]} elements elementos [data-count]
   * @param {{duration?: number, threshold?: number}} [options]
   */
  constructor(elements, options = {}) {
    super();
    this.#elements = elements;
    this.#duration = options.duration ?? 1200;
    this.#threshold = options.threshold ?? 0.5;
  }

  init() {
    this.#observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          this.#observer.unobserve(entry.target);
          this.#animate(entry.target);
        }
      },
      { threshold: this.#threshold }
    );
    this.#elements.forEach((el) => this.#observer.observe(el));
  }

  destroy() {
    this.#observer?.disconnect();
    for (const frame of this.#frames) globalThis.cancelAnimationFrame(frame);
  }

  #animate(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? "";
    if (Number.isNaN(target)) return;
    let start = null;

    const step = (timestamp) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / this.#duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) this.#frames.add(globalThis.requestAnimationFrame(step));
    };
    this.#frames.add(globalThis.requestAnimationFrame(step));
  }
}
