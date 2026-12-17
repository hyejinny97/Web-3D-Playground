import * as THREE from "three";
import type { ModelType } from "../BeamProjectorProject.types";
import { PLANE_SIZE } from "../BeamProjectorProject.constants";
import { GLTFLoader } from "three/examples/jsm/Addons.js";

class Model implements ModelType {
  private loadingManager: THREE.LoadingManager;
  root = new THREE.Object3D();

  constructor({ loadingManager }: { loadingManager: THREE.LoadingManager }) {
    this.loadingManager = loadingManager;
  }

  async init() {
    await this.loadGLTF();
    this.createFloor();
  }

  private async loadGLTF() {
    const loader = new GLTFLoader(this.loadingManager);
    const gltf = await loader.loadAsync("/models/angel_statue.glb");

    const SCALE_SIZE = 1500;
    gltf.scene.scale.set(SCALE_SIZE, SCALE_SIZE, SCALE_SIZE);
    this.root.add(gltf.scene);
  }

  private createFloor() {
    const geometry = new THREE.PlaneGeometry(
      PLANE_SIZE.width,
      PLANE_SIZE.height,
    );
    const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geometry, material);

    mesh.rotateX(-Math.PI / 2);
    this.root.add(mesh);
  }
}

export default Model;
