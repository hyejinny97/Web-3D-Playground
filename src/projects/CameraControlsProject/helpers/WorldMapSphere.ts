import * as THREE from "three";
import type { WorldMapSphereType } from "../CameraControlsProject.types";

class WorldMapSphere implements WorldMapSphereType {
  private loadingManager: THREE.LoadingManager;
  private texture: THREE.Texture | null = null;
  model: THREE.Mesh | null = null;

  constructor({ loadingManager }: { loadingManager: THREE.LoadingManager }) {
    this.loadingManager = loadingManager;
  }

  async init() {
    await this.loadTexture();
    this.createModel();
  }

  private async loadTexture() {
    const loader = new THREE.TextureLoader(this.loadingManager);
    this.texture = await loader.loadAsync("/textures/world-map.jpg");
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.magFilter = THREE.NearestFilter;
  }

  private createModel() {
    const geometry = new THREE.SphereGeometry(1.5);
    const material = new THREE.MeshPhongMaterial({
      map: this.texture,
    });
    this.model = new THREE.Mesh(geometry, material);
  }
}

export default WorldMapSphere;
