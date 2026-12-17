import * as THREE from "three";
import type { ConstructorProps } from "@/types/project";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import type { LoadManagerType } from "./BeamProjectorProject.types";
import Model from "./helpers/Model";
import { PLANE_SIZE } from "./BeamProjectorProject.constants";

type BeamProjectorProjectProps = ConstructorProps & {
  loadManager: LoadManagerType;
};

@RenderLoop()
class BeamProjectorProject extends BaseProject {
  private loadManager: LoadManagerType;
  private stopRender = false;

  constructor({ canvasEl, loadManager }: BeamProjectorProjectProps) {
    super({ canvasEl });
    this.loadManager = loadManager;
    this.setupModel();
  }

  init() {
    this.setupRenderer();
    this.setupCamera();
    this.setupScene();
    this.setupLight();
    this.setupControls();
    this.setupResizeObserver();
  }

  setupCamera() {
    super.setupCamera();
    if (this.camera) {
      this.camera.position.set(
        0,
        PLANE_SIZE.height / 3,
        PLANE_SIZE.height / 2 + PLANE_SIZE.width ** 0.5,
      );
    }
  }

  setupControls() {
    super.setupControls();
    if (this.controls) {
      this.controls.target.set(0, PLANE_SIZE.height / 3, 0);
      this.controls.update();
    }
  }

  setupLight() {
    const ambientLight = new THREE.AmbientLight("white", 0.2);
    this.scene?.add(ambientLight);
  }

  async setupModel() {
    const loadingManager = this.generateLoadingManager();
    const model = new Model({ loadingManager });

    await model.init();
    if (this.stopRender) return;

    this.scene?.add(model.root);
  }

  generateLoadingManager(): THREE.LoadingManager {
    const { onStart, onProgress, onLoad } = this.loadManager;
    const manager = new THREE.LoadingManager(
      onLoad,
      (_: string, loaded: number, total: number) =>
        onProgress((loaded / total) * 100),
    );
    manager.onStart = onStart;
    return manager;
  }

  dispose() {
    super.dispose();
    this.stopRender = true;
  }
}

export default BeamProjectorProject;
