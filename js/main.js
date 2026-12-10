/**
 * RAÍZ DE COMPOSICIÓN (composition root) — el ÚNICO archivo donde se
 * conocen las clases concretas.
 *
 * DIP (Inversión de Dependencias): los componentes reciben sus
 * dependencias (clipboard, notifier, mailer) ya construidas; nadie más
 * instancia servicios. Cambiar una implementación = una línea aquí.
 *
 * SRP: este archivo solo arma y arranca la aplicación.
 */
import { CONFIG } from "./config.js";
import { App } from "./core/App.js";
import { ToastNotifier } from "./services/ToastNotifier.js";
import { ClipboardService } from "./services/ClipboardService.js";
import { MailtoMailer } from "./services/MailtoMailer.js";
import { Typewriter } from "./components/Typewriter.js";
import { Marquee } from "./components/Marquee.js";
import { Navbar } from "./components/Navbar.js";
import { MobileMenu } from "./components/MobileMenu.js";
import { ScrollSpy } from "./components/ScrollSpy.js";
import { ScrollReveal } from "./components/ScrollReveal.js";
import { CounterAnimator } from "./components/CounterAnimator.js";
import { BackToTop } from "./components/BackToTop.js";
import { CopyButtons } from "./components/CopyButtons.js";
import { ContactForm } from "./components/ContactForm.js";
import "./contact-form-handler.js";
import { FooterYear } from "./components/FooterYear.js";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

/* ---------- Servicios (abstracciones compartidas) ---------- */
const notifier = new ToastNotifier($("#toast"), CONFIG.toast);
const clipboard = new ClipboardService();
const mailer = new MailtoMailer(CONFIG.contactEmail);

/* ---------- Componentes con dependencias inyectadas ---------- */
const app = new App()
  .register(new Typewriter($("#typewriter"), CONFIG.typewriter))
  .register(new Marquee($("#marquee")))
  .register(new Navbar($("#nav"), CONFIG.navbar))
  .register(new MobileMenu($("#burger"), $("#navLinks")))
  .register(
    new ScrollSpy(
      $$(".nav-links a"),
      CONFIG.sectionIds.map((id) => document.getElementById(id)).filter(Boolean),
      CONFIG.scrollSpy
    )
  )
  .register(new ScrollReveal($$(".reveal"), CONFIG.reveal))
  .register(new CounterAnimator($$("[data-count]"), CONFIG.counters))
  .register(new BackToTop($("#toTop"), CONFIG.backToTop))
  .register(new CopyButtons($$("[data-copy]"), clipboard, notifier))
  .register(new ContactForm($("#contactForm"), mailer, notifier))
  .register(new FooterYear($("#year")));

app.start();

/* Acceso en consola para depuración: window.__portfolioApp.stop() */
globalThis.__portfolioApp = app;
