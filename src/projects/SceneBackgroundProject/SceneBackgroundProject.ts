import * as THREE from "three";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helper/Model";
import CameraZoomHelper from "@/helpers/CameraZoomHelper";
import type { ConstructorProps } from "@/types/project";
import type {
  BackgroundType,
  LoadManagerType,
} from "./SceneBackgroundProject.types";
import BackgroundManager from "./helper/BackgroundManager";
import { BACKGROUND } from "./SceneBackgroundProject.constants";

type SceneBackgroundProjectProps = ConstructorProps & {
  loadManager: LoadManagerType;
};

@RenderLoop()
class SceneBackgroundProject extends BaseProject {
  private loadManager: LoadManagerType;
  declare private backgroundManager: BackgroundManager;
  private background: BackgroundType;
  private stopRender = false;

  constructor({ canvasEl, loadManager }: SceneBackgroundProjectProps) {
    super({ canvasEl });
    this.loadManager = loadManager;
    this.background = BACKGROUND.color;
    this.setupScene();
    this.setupModel();
  }

  init() {
    this.setupRenderer();
    this.setupCamera();
    this.setupLight();
    this.setupControls();
    this.setupResizeObserver();
  }

  setupLight() {
    const ambientLight = new THREE.AmbientLight("white", 0.5);
    this.scene?.add(ambientLight);
  }

  setupScene() {
    super.setupScene();
    if (!this.scene || !this.renderer) return;

    const loadingManager = this.generateLoadingManager();
    this.backgroundManager = new BackgroundManager({
      scene: this.scene,
      renderer: this.renderer,
      loadingManager,
      initBackground: this.background,
    });
  }

  async setupModel() {
    await this.backgroundManager.init();
    if (this.stopRender) return;

    const model = new Model();
    this.scene?.add(model.root);

    const zoomHelper = new CameraZoomHelper(this.camera!);
    zoomHelper.fit({ obj: this.scene!, margin: 0.5 });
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

export default SceneBackgroundProject;
