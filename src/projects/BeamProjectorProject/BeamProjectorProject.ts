import * as THREE from "three";
import type { ConstructorProps } from "@/types/project";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import type { LoadManagerType } from "./BeamProjectorProject.types";
import Model from "./helpers/Model";
import { PLANE_SIZE } from "./BeamProjectorProject.constants";
import SpotLightService from "./helpers/SpotLightService";

type BeamProjectorProjectProps = Required<ConstructorProps> & {
  loadManager: LoadManagerType;
  videoEl: HTMLVideoElement;
};

@RenderLoop()
class BeamProjectorProject extends BaseProject {
  private videoEl: HTMLVideoElement;
  private loadManager: LoadManagerType;
  private stopRender = false;
  declare private spotLightService: SpotLightService;

  constructor({
    canvasEl,
    videoEl,
    controlUI,
    loadManager,
  }: BeamProjectorProjectProps) {
    super({ canvasEl, controlUI });
    this.videoEl = videoEl;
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

  setupRenderer() {
    super.setupRenderer();
    if (this.renderer) {
      this.renderer.shadowMap.enabled = true;
    }
  }

  setupCamera() {
    super.setupCamera();
    if (this.camera) {
      this.camera.position.set(
        0,
        PLANE_SIZE.height / 2,
        PLANE_SIZE.height / 2 + PLANE_SIZE.width ** 0.5,
      );
    }
  }

  setupControls() {
    super.setupControls();
    if (this.controls) {
      this.controls.target.set(0, PLANE_SIZE.height / 2.5, 0);
      this.controls.update();
    }
  }

  setupLight() {
    const ambientLight = new THREE.AmbientLight("white", 0.2);
    this.scene?.add(ambientLight);
  }

  async setupModel() {
    if (!this.controlUI || !this.scene) return;
    const loadingManager = this.generateLoadingManager();

    const model = new Model({ loadingManager });
    this.spotLightService = new SpotLightService({
      videoEl: this.videoEl,
      loadingManager,
      controlUI: this.controlUI,
    });

    await Promise.allSettled([model.init(), this.spotLightService.init()]);
    if (this.stopRender) return;

    this.scene.add(model.root);
    this.scene.add(this.spotLightService.light);
    this.scene.add(this.spotLightService.lightHelper);
    this.spotLightService.createControlUI();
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

  update() {
    this.spotLightService.update();
  }

  dispose() {
    super.dispose();
    this.stopRender = true;
    this.spotLightService.lightHelper.dispose();
    this.spotLightService.reset();
  }
}

export default BeamProjectorProject;
