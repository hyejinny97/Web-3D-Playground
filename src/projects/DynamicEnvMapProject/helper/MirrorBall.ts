import * as THREE from "three";
import type { MirrorBallType } from "../DynamicEnvMapProject.types";
import { BALL_NAME, BALL_RADIUS } from "../DynamicEnvMapProject.constants";

class MirrorBall implements MirrorBallType {
  declare model: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
  declare cubeCamera: THREE.CubeCamera;

  constructor({ color }: { color: THREE.ColorRepresentation }) {
    this.createModel(color);
    this.setDynamicEnvMap();
  }

  private createModel(color: THREE.ColorRepresentation) {
    const geometry = new THREE.SphereGeometry(BALL_RADIUS);
    const material = new THREE.MeshStandardMaterial({
      color,
      roughness: 0,
      metalness: 1,
    });
    this.model = new THREE.Mesh(geometry, material);
    this.model.name = BALL_NAME.green;
  }

  private setDynamicEnvMap() {
    const cubeRT = new THREE.WebGLCubeRenderTarget(64, {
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

export default MirrorBall;
