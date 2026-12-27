import {
  Box3,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Vector3,
  type Object3D,
} from "three";
import type { getTortillaPose } from "./tortilla-motion";

export function createTortillaScene() {
  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 10);
  const pivot = new Group();
  const key = new DirectionalLight(0xffefda, 2.6);
  key.position.set(-2, 4, 3);
  const openingKey = key.color.clone();
  const matchKey = new Color(0xfff7ee);
  const rim = new DirectionalLight(0xfff6e8, 1.6);
  rim.position.set(1, 2, -3);
  scene.add(pivot, new HemisphereLight(0xfaf5eb, 0x9b8272, 2.2), key, rim);

  return {
    scene,
    camera,
    setModel(model: Object3D) {
      let hasTortillaMaterial = false;
      model.traverse((object) => {
        if (!(object instanceof Mesh) || !object.geometry.hasAttribute("uv")) return;
        hasTortillaMaterial ||= [object.material].flat().some((material) =>
          material instanceof MeshStandardMaterial
          && Boolean(material.map && material.normalMap && material.roughnessMap && material.metalnessMap),
        );
      });
      const bounds = new Box3().setFromObject(model);
      const size = bounds.getSize(new Vector3());
      const diameter = Math.max(size.x, size.z);
      if (!hasTortillaMaterial || !Number.isFinite(diameter) || diameter <= 0) {
        throw new Error("No se pudo preparar la tortilla texturizada");
      }
      model.position.sub(bounds.getCenter(new Vector3()));
      pivot.scale.setScalar(1 / diameter);
      pivot.add(model);
    },
    setPose({ yaw, zoom, elevation, match }: ReturnType<typeof getTortillaPose>) {
      pivot.rotation.y = yaw;
      key.color.lerpColors(openingKey, matchKey, match);
      key.intensity = 2.6 - 0.45 * match;
      camera.position.set(0, elevation / zoom, 1.65 / zoom);
      camera.lookAt(0, 0, 0);
    },
  };
}
