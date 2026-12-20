import { getTortillaPose, stepTortillaIdle, tortillaIdleDuration } from "./tortilla-motion";

let scrollTriggerSuspended = false;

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
  function releaseScrollTrigger() {
    if (!scrollTriggerSuspended && ScrollTrigger.getAll().length === 0) {
      ScrollTrigger.disable();
      scrollTriggerSuspended = true;
    }
  }

  if (signal.aborted) {
    releaseScrollTrigger();
    signal.throwIfAborted();
  }
  if (scrollTriggerSuspended) {
    ScrollTrigger.enable();
    scrollTriggerSuspended = false;
  }

  const scroll = { progress: 0 };
  let idle = 0;
  let timeRemaining = tortillaIdleDuration * 1_000;
  let visible = false;
  let ticking = false;
  let lastFrameAt = 0;

  function draw() {
    if (signal.aborted || !visible || document.hidden) return;
    try {
      tortilla.setPose(getTortillaPose(idle, scroll.progress));
      view.render();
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
    releaseScrollTrigger();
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
        end: () => `+=${Math.min(hero.offsetHeight * 0.46, window.innerHeight * 0.54)}`,
        scrub: 0.22,
      },
    });
  });
  resize.observe(stage);
  window.addEventListener("resize", fit, { signal });
  document.addEventListener("visibilitychange", sync, { signal });

  stage.append(canvas);
  stage.dataset["state"] = "ready";
  return {
    setVisible(value: boolean) {
      visible = value;
      fit();
      syncTicker();
    },
  };
}
