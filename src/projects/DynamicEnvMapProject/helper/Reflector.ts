import * as THREE from "three";
import type { ReflectorType } from "../DynamicEnvMapProject.types";

class Reflector implements ReflectorType {
  declare model: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhongMaterial>;
  declare cubeCamera: THREE.CubeCamera;

  constructor({ geometry }: { geometry: THREE.BufferGeometry }) {
    this.createModel(geometry);
    this.setDynamicEnvMap();
  }

  private createModel(geometry: THREE.BufferGeometry) {
    const material = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      reflectivity: 0.95,
    });
    this.model = new THREE.Mesh(geometry, material);
  }

  private setDynamicEnvMap() {
    const cubeRT = new THREE.WebGLCubeRenderTarget(512, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    this.cubeCamera = new THREE.CubeCamera(0.1, 1000, cubeRT);

    this.model.material.envMap = cubeRT.texture;
    this.model.material.needsUpdate = true;
  }

  update(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
    this.model.visible = false;
    this.cubeCamera.position.copy(this.model.position);
    this.cubeCamera.update(renderer, scene);
    this.model.visible = true;
  }
}

export default Reflector;
