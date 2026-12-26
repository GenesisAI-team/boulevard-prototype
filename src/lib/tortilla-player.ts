import {
  getBarraReveal,
  getTortillaPose,
  stepTortillaIdle,
  tortillaApproachStart,
  tortillaIdleDuration,
} from "./tortilla-motion";

export async function playTortilla(
  stage: HTMLElement,
  hero: HTMLElement,
  url: string,
  signal: AbortSignal,
  onFailure: () => void,
) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL 2 no está disponible");

  let dispose = () => {
    if (!context.isContextLost()) context.getExtension("WEBGL_lose_context")?.loseContext();
  };
  signal.addEventListener("abort", () => {
    canvas.remove();
    dispose();
  }, { once: true });

  const [{ createModelView }, { createTortillaScene }] = await Promise.all([
    import("./model-view"),
    import("./tortilla-scene"),
  ]);
  signal.throwIfAborted();

  const tortilla = createTortillaScene();
  const view = createModelView(canvas, context, tortilla.scene, tortilla.camera, onFailure);
  dispose = view.dispose;

  const model = await view.load(url);
  signal.throwIfAborted();
  tortilla.setModel(model);
  tortilla.setPose(getTortillaPose(0, 0));
  view.resize(stage.clientWidth, stage.clientHeight);
  view.render();
  signal.throwIfAborted();

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);
  signal.throwIfAborted();

  const portrait = document.querySelector<HTMLImageElement>("#barra img");
  const reveal = document.createElement("div");
  reveal.className = "tortilla-reveal";
  reveal.setAttribute("aria-hidden", "true");
  const photo = document.createElement("img");
  photo.alt = "";
  reveal.append(photo);
  let photoReady = false;
  let portraitEnabled = false;

  const scroll = { progress: 0 };
  let idle = 0;
  let timeRemaining = tortillaIdleDuration * 1_000;
  let visible = false;
  let ticking = false;
  let lastFrameAt = 0;

  function draw() {
    if (signal.aborted || !visible || document.hidden) return;
    try {
      // A late decode must not switch camera or reveal the portrait mid-scroll.
      portraitEnabled ||= photoReady && scroll.progress <= tortillaApproachStart;
      const mix = portraitEnabled ? getBarraReveal(scroll.progress) : 0;
      reveal.style.opacity = String(Math.min(1, mix / 0.65));
      canvas.style.visibility = mix === 1 ? "hidden" : "";
      if (mix > 0) {
        const { clientWidth: width, clientHeight: height } = stage;
        const cover = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
        // Center the plate (57%, 69% in the source) before pulling out to the portrait.
        const matchedScale = width * 0.85 / (cover * photo.naturalWidth * 0.33);
        const zoomOut = Math.max(0, (mix - 0.38) / 0.62);
        const zoom = 1 + (matchedScale - 1) * (1 - zoomOut);
        const x = -0.07 * cover * photo.naturalWidth * zoom * (1 - zoomOut);
        const y = -0.19 * cover * photo.naturalHeight * zoom * (1 - zoomOut);
        photo.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
        const radiusX = 47 + 68 * mix;
        const radiusY = 20 + 95 * zoomOut;
        reveal.style.maskImage = mix === 1
          ? "none"
          : `radial-gradient(ellipse ${radiusX}% ${radiusY}% at 50% 52%, black 76%, transparent)`;
      }
      if (mix < 1) {
        tortilla.setPose(getTortillaPose(idle, scroll.progress, portraitEnabled));
        view.render();
      }
    } catch {
      onFailure();
    }
  }

  function tick() {
    const now = performance.now();
    const delta = Math.min(now - lastFrameAt, timeRemaining);
    lastFrameAt = now;
    timeRemaining -= delta;
    idle = stepTortillaIdle(idle, scroll.progress, delta);
    draw();
    syncTicker();
  }

  function syncTicker() {
    const shouldTick = !signal.aborted && visible && !document.hidden
      && scroll.progress < 1 && timeRemaining > 0;
    if (shouldTick === ticking) return;
    ticking = shouldTick;
    if (shouldTick) {
      lastFrameAt = performance.now();
      gsap.ticker.add(tick);
    } else {
      gsap.ticker.remove(tick);
    }
  }

  function sync() {
    draw();
    syncTicker();
  }

  function fit() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height || !visible) return;
    view.resize(width, height);
    draw();
  }

  const animations = gsap.context(() => {});
  const resize = new ResizeObserver(fit);
  signal.addEventListener("abort", () => {
    gsap.ticker.remove(tick);
    animations.revert();
    resize.disconnect();
    reveal.remove();
  }, { once: true });
  animations.add(() => {
    gsap.to(scroll, {
      progress: 1,
      ease: "none",
      onUpdate() {
        if (!ticking) sync();
      },
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: () => {
          // Keep the face visible as the portrait settles.
          const portraitLimit = stage.getBoundingClientRect().top - hero.getBoundingClientRect().top
            + stage.clientHeight * 0.23;
          return `+=${Math.min(hero.offsetHeight * 0.46, window.innerHeight * 0.54, portraitLimit)}`;
        },
        scrub: 0.22,
      },
    });
  });
  resize.observe(stage);
  window.addEventListener("resize", fit, { signal });
  document.addEventListener("visibilitychange", sync, { signal });

  stage.append(canvas, reveal);
  if (portrait) {
    photo.src = portrait.currentSrc || portrait.src;
    void photo.decode().then(() => {
      if (signal.aborted) return;
      photoReady = true;
      sync();
    }, () => {
      // Keep the 3D view if the portrait cannot be decoded.
    });
  }
  stage.dataset["state"] = "ready";
  return {
    setVisible(value: boolean) {
      visible = value;
      fit();
      syncTicker();
    },
  };
}
