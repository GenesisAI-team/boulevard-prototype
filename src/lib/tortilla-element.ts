import { selectTortillaVariant } from "./tortilla-motion";
import type { playTortilla } from "./tortilla-player";

function connectTortilla(stage: HTMLElement, hero: HTMLElement) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const connection = new AbortController();
  const poster = stage.querySelector("img");
  let visible = false;
  let pageActive = true;
  let failed = false;
  let variant: ReturnType<typeof selectTortillaVariant> | undefined;
  let session: AbortController | undefined;
  let player: Awaited<ReturnType<typeof playTortilla>> | undefined;

  function stop() {
    session?.abort();
    session = undefined;
    player = undefined;
    stage.dataset["state"] = failed ? "fallback" : "poster";
  }

  function sync() {
    if (!pageActive || motion.matches) {
      stop();
      return;
    }
    player?.setVisible(visible);
    if (!visible || failed || session) return;

    const controller = new AbortController();
    const { signal } = controller;
    session = controller;
    stage.dataset["state"] = "loading";
    variant ??= selectTortillaVariant(window.innerWidth);
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    const url = `${base}/media/models/tortilla/tortilla-${variant}-balanced.glb`;

    const fail = () => {
      if (signal.aborted) return;
      failed = true;
      stop();
    };

    void (async () => {
      await poster?.decode().catch(() => undefined);
      if (signal.aborted) return;
      const { playTortilla } = await import("./tortilla-player");
      if (signal.aborted) return;
      const active = await playTortilla(stage, hero, url, signal, fail);
      if (signal.aborted) return;
      player = active;
      player.setVisible(visible);
    })().catch(fail);
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    sync();
  });
  observer.observe(stage);

  const { signal } = connection;
  motion.addEventListener("change", sync, { signal });
  window.addEventListener("pagehide", () => {
    pageActive = false;
    sync();
  }, { signal });
  window.addEventListener("pageshow", () => {
    pageActive = true;
    sync();
  }, { signal });

  return () => {
    observer.disconnect();
    connection.abort();
    stop();
  };
}

class TortillaElement extends HTMLElement {
  #disconnect: (() => void) | undefined;

  connectedCallback() {
    const hero = this.closest<HTMLElement>("#hero");
    if (hero) this.#disconnect = connectTortilla(this, hero);
  }

  disconnectedCallback() {
    this.#disconnect?.();
    this.#disconnect = undefined;
  }
}

customElements.define("boulevard-tortilla", TortillaElement);
