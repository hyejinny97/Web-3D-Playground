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
  private background: BackgroundType;
  declare private backgroundManager: BackgroundManager;
  declare private model: Model;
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

  setupScene() {
    super.setupScene();
    if (!this.scene || !this.renderer) return;

    const loadingManager = this.generateLoadingManager();
    this.backgroundManager = new BackgroundManager({
      scene: this.scene,
      renderer: this.renderer,
      canvasEl: this.canvasEl,
      loadingManager,
    });
  }

  async setupModel() {
    await this.backgroundManager.init();
    if (this.stopRender) return;

    this.model = new Model();
    this.scene?.add(this.model.root);

    const zoomHelper = new CameraZoomHelper(this.camera!);
    zoomHelper.fit({ obj: this.scene!, margin: 0.5 });

    this.changeBackground(this.background);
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

  changeBackground(background: BackgroundType) {
    if (!this.model) return;

    this.background = background;
    this.backgroundManager.setBackground(background);

    switch (background) {
      case BACKGROUND.color:
      case BACKGROUND.simpleMap:
        this.model.addEmissiveToGoldSphere();
        break;
      case BACKGROUND.cubeMap:
      case BACKGROUND.rectMap:
        this.model.removeEmissiveToGoldSphere();
        break;
    }
  }

  handleResizeEvent() {
    super.handleResizeEvent();
    if (this.background === BACKGROUND.simpleMap) {
      this.backgroundManager.coverSimpleMap();
    }
  }

  dispose() {
    super.dispose();
    this.backgroundManager.dispose();
    this.stopRender = true;
  }
}

export default SceneBackgroundProject;
