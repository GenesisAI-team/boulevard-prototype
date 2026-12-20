import {
  Mesh,
  NeutralToneMapping,
  Texture,
  WebGLRenderer,
  type Material,
  type PerspectiveCamera,
  type Scene,
} from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

function disposeModel(model: GLTF) {
  const geometries = new Set<Mesh["geometry"]>();
  const materials = new Set<Material>();
  const textures = new Set<Texture>();
  const images = new Set<ImageBitmap>();

  for (const scene of model.scenes) {
    scene.removeFromParent();
    scene.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      geometries.add(object.geometry);
      for (const material of [object.material].flat()) materials.add(material);
    });
  }
  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) {
    for (const value of Object.values(material)) {
      if (value instanceof Texture) textures.add(value);
    }
    material.dispose();
  }
  for (const texture of textures) {
    const image: unknown = texture.source.data;
    if (typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) images.add(image);
    texture.dispose();
  }
  for (const image of images) image.close();
}

export function createModelView(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  scene: Scene,
  camera: PerspectiveCamera,
  onContextLost: () => void,
) {
  if (context.isContextLost()) throw new Error("El contexto WebGL se ha perdido");
  const renderer = new WebGLRenderer({ canvas, context });
  const abort = new AbortController();
  const loseContext = context.getExtension("WEBGL_lose_context");
  let model: GLTF | undefined;
  let shaderFailed = false;
  let width = 0;
  let height = 0;
  let pixelRatio = 0;
  renderer.toneMapping = NeutralToneMapping;
  renderer.debug.onShaderError = () => { shaderFailed = true; };
  canvas.addEventListener("webglcontextlost", onContextLost);

  return {
    async load(url: string) {
      const response = await fetch(url, { signal: abort.signal });
      if (!response.ok) throw new Error(`GLB: HTTP ${response.status}`);

      const bytes = await response.arrayBuffer();
      abort.signal.throwIfAborted();
      const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
      const decoded = await loader.parseAsync(bytes, new URL(".", response.url).href);
      if (abort.signal.aborted) {
        disposeModel(decoded);
        abort.signal.throwIfAborted();
      }

      model = decoded;
      return decoded.scene;
    },
    resize(nextWidth: number, nextHeight: number) {
      const nextPixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
      if (nextWidth === width && nextHeight === height && nextPixelRatio === pixelRatio) return;
      width = nextWidth;
      height = nextHeight;
      pixelRatio = nextPixelRatio;
      renderer.setDrawingBufferSize(width, height, pixelRatio);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    render() {
      renderer.render(scene, camera);
      if (shaderFailed || context.isContextLost()) throw new Error("Falló el render WebGL");
    },
    dispose() {
      if (abort.signal.aborted) return;
      abort.abort();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      if (model) disposeModel(model);
      model = undefined;
      renderer.dispose();
      if (!context.isContextLost()) loseContext?.loseContext();
    },
  };
}
