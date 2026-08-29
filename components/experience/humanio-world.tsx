"use client";

import Script from "next/script";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const VIDEO_URL = "/humanio-transform.mp4?v=240-complete";
const POSTER_URL = "/humanio-poster.webp";
const WHATSAPP_URL =
  "https://wa.me/526672013019?text=Hola%20Humanio%2C%20quiero%20explorar%20c%C3%B3mo%20aplicar%20IA%20en%20mi%20negocio.";

const stops = [
  { label: "Humanidad", progress: 0 },
  { label: "Potencial", progress: 0.2 },
  { label: "Automatización", progress: 0.36 },
  { label: "Agentes", progress: 0.52 },
  { label: "Cambio", progress: 0.68 },
  { label: "Contacto", progress: 0.84 },
];

declare global {
  interface Window {
    ScrollCraft?: {
      mount: (root: Document | HTMLElement) => ScrollCraftInstance;
    };
    __sc?: ScrollCraftInstance;
  }
}

type ScrollCraftInstance = {
  layout?: () => void;
};

export function HumanioWorld() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const mountScrollCraft = useCallback(() => {
    const root = rootRef.current;
    if (!root || !window.ScrollCraft || root.dataset.scMounted === "true") return;

    window.__sc = window.ScrollCraft.mount(document);
    root.dataset.scMounted = "true";

    const relayout = () => window.dispatchEvent(new Event("resize"));
    window.requestAnimationFrame(relayout);
    document.fonts?.ready.then(relayout);
  }, []);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const root = rootRef.current;
      if (!root) return;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const nextIndex =
        progress < 0.16
          ? 0
          : progress < 0.32
            ? 1
            : progress < 0.48
              ? 2
              : progress < 0.64
                ? 3
                : progress < 0.8
                  ? 4
                  : 5;

      root.style.setProperty("--humanio-progress", progress.toFixed(4));
      root.dataset.scVerifyState = `${nextIndex}:${Math.round(progress * 100)}`;
      setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goTo = (progress: number) => {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      0,
    );
    window.scrollTo({
      top: maxScroll * progress,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <main
      ref={rootRef}
      className={`humanio-world humanio-world--step-${activeIndex}`}
      data-sc-mode="worldflight"
      data-sc-seam="0.16"
    >
      <Script
        id="scrollcraft-runtime"
        src="/scrollcraft.js"
        strategy="afterInteractive"
        onReady={mountScrollCraft}
      />

      <div className="humanio-stage" data-sc-world aria-hidden="true">
        <div
          className="humanio-film"
          data-sc-segment
          data-sc-w="7"
          data-sc-waypoint="Transformación"
        >
          <Image
            className="sc-world__poster"
            data-sc-poster
            src={POSTER_URL}
            width={1280}
            height={720}
            alt=""
            unoptimized
            priority
          />
          <video
            data-sc-src={VIDEO_URL}
            data-sc-lerp="0.42"
            muted
            playsInline
            preload="none"
            aria-hidden="true"
          />
        </div>
        <div className="humanio-frame" />
      </div>

      <div className="humanio-copy-layer" data-sc-world-copy>
        <div className="humanio-scrim sc-world__scrim" aria-hidden="true" />
        <div className="humanio-focus" aria-hidden="true">
          <span />
        </div>

        <section
          className="humanio-copy humanio-copy--hero"
          data-sc-copy
          data-sc-window="0 0.16 0 0.1"
          aria-labelledby="humanio-title"
          aria-hidden={activeIndex !== 0}
        >
          <p className="humanio-kicker">Humanio, inteligencia con propósito</p>
          <h1 id="humanio-title">
            Potenciando humanos <span>con IA.</span>
          </h1>
          <p className="humanio-body">
            La tecnología cambia. Tu capacidad de crear, decidir y crecer se
            multiplica con ella.
          </p>
          <div className="humanio-signal" aria-hidden="true">
            <span className="humanio-signal__word">Humanidad</span>
            <span className="humanio-signal__line" />
          </div>
        </section>

        <section
          className="humanio-copy"
          data-sc-copy
          data-sc-window="0.16 0.32 0.1 0.1"
          aria-labelledby="potential-title"
          aria-hidden={activeIndex !== 1}
        >
          <p className="humanio-kicker">El potencial ya está en tu negocio</p>
          <h2 id="potential-title">
            La IA convierte <span>posibilidades</span> en movimiento.
          </h2>
          <p className="humanio-body">
            Modernización web, automatizaciones, agentes de IA y chatbots de
            WhatsApp diseñados alrededor de la forma en que trabajas.
          </p>
          <div className="humanio-signal" aria-hidden="true">
            <span className="humanio-signal__word">Potencial</span>
            <span className="humanio-signal__line" />
          </div>
        </section>

        <section
          className="humanio-copy"
          data-sc-copy
          data-sc-window="0.32 0.48 0.1 0.1"
          aria-labelledby="automation-title"
          aria-hidden={activeIndex !== 2}
        >
          <p className="humanio-kicker">Productividad que recupera tu tiempo</p>
          <h2 id="automation-title">
            Automatiza lo repetitivo. <span>Enfócate en crecer.</span>
          </h2>
          <p className="humanio-body">
            Eliminamos tareas repetitivas con flujos de trabajo inteligentes
            que ahorran tiempo y reducen errores humanos.
          </p>
          <div className="humanio-signal" aria-hidden="true">
            <span className="humanio-signal__word">Automatización</span>
            <span className="humanio-signal__line" />
          </div>
        </section>

        <section
          className="humanio-copy"
          data-sc-copy
          data-sc-window="0.48 0.64 0.1 0.1"
          aria-labelledby="agents-title"
          aria-hidden={activeIndex !== 3}
        >
          <p className="humanio-kicker">Inteligencia que actúa contigo</p>
          <h2 id="agents-title">
            Agentes que aprenden, <span>razonan y actúan.</span>
          </h2>
          <p className="humanio-body">
            Creamos asistentes inteligentes disponibles 24/7 para atender
            tareas y acompañar la operación de tu empresa.
          </p>
          <div className="humanio-signal" aria-hidden="true">
            <span className="humanio-signal__word">Agentes de IA</span>
            <span className="humanio-signal__line" />
          </div>
        </section>

        <section
          className="humanio-copy"
          data-sc-copy
          data-sc-window="0.64 0.8 0.1 0.1"
          aria-labelledby="change-title"
          aria-hidden={activeIndex !== 4}
        >
          <p className="humanio-kicker">De la visión a la ejecución</p>
          <h2 id="change-title">
            El cambio empieza por <span>entenderte.</span>
          </h2>
          <p className="humanio-body">
            Entendemos el reto, diseñamos la solución, la implementamos y
            acompañamos su evolución dentro de tu empresa.
          </p>
          <div className="humanio-signal" aria-hidden="true">
            <span className="humanio-signal__word">Cambio</span>
            <span className="humanio-signal__line" />
          </div>
        </section>

        <section
          className="humanio-copy humanio-copy--finale"
          data-sc-copy
          data-sc-window="0.8 1 0.1 0"
          aria-labelledby="contact-title"
          aria-hidden={activeIndex !== 5}
        >
          <p className="humanio-kicker">Tu siguiente transformación</p>
          <h2 id="contact-title">
            Hagamos visible <span>tu potencial.</span>
          </h2>
          <p className="humanio-body">
            Cuéntanos qué quieres cambiar. Empecemos con una conversación
            directa y humana.
          </p>
          <a
            className="humanio-cta"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            tabIndex={activeIndex === 5 ? 0 : -1}
          >
            Contactar
            <span aria-hidden="true">↗</span>
          </a>
          <div className="humanio-signal" aria-hidden="true">
            <span className="humanio-signal__word">Acción</span>
            <span className="humanio-signal__line" />
          </div>
        </section>
      </div>

      <header className="humanio-chrome">
        <button
          className="humanio-wordmark"
          type="button"
          onClick={() => goTo(0)}
          aria-label="Volver al inicio"
        >
          HUMANIO<span>.</span>
        </button>
        <a
          className="humanio-contact-link"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
        >
          Contactar
        </a>
      </header>

      <nav className="humanio-route" aria-label="Recorrido de la experiencia">
        <span className="humanio-route__label" aria-live="polite">
          {stops[activeIndex].label}
        </span>
        <div className="humanio-route__track" aria-hidden="true">
          <span />
        </div>
        <div className="humanio-route__stops">
          {stops.map((stop, index) => (
            <button
              key={stop.label}
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              aria-current={index === activeIndex ? "step" : undefined}
              aria-label={`Ir a ${stop.label}`}
              onClick={() => goTo(stop.progress)}
            >
              <span />
            </button>
          ))}
        </div>
      </nav>

      <p className="humanio-credit">Humanidad × tecnología</p>
      <div data-sc-spacer aria-hidden="true" />
    </main>
  );
}
