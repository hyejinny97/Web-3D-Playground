import * as THREE from "three";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import type {
  ControlType,
  LoadManagerType,
} from "./CameraControlsProject.types";
import type { ConstructorProps } from "@/types/project";
import WorldMapSphere from "./helpers/WorldMapSphere";
import ControlsService from "./helpers/ControlsService";
import { CONTROLS } from "./CameraControlsProject.constants";

type CameraControlsProjectProps = Required<ConstructorProps> & {
  loadManager: LoadManagerType;
};

@RenderLoop()
class CameraControlsProject extends BaseProject {
  private loadManager: LoadManagerType;
  private stopRender = false;
  declare private controlsService: ControlsService;
  declare private control: ControlType;

  constructor({
    canvasEl,
    controlUI,
    loadManager,
  }: CameraControlsProjectProps) {
    super({ canvasEl, controlUI });
    this.loadManager = loadManager;
    this.control = CONTROLS.orbit;
    this.setupModel();
    this.setupControls();
  }

  init() {
    this.setupRenderer();
    this.setupCamera();
    this.setupScene();
    this.setupLight();
    this.setupResizeObserver();
  }

  setupLight() {
    const ambientLight = new THREE.AmbientLight("white", 0.5);
    const directionalLight1 = new THREE.DirectionalLight("white", 1);
    const directionalLight2 = new THREE.DirectionalLight("white", 1);
    directionalLight1.position.set(2, 2, 2);
    directionalLight2.position.set(-2, 2, 2);
    this.scene?.add(ambientLight);
    this.scene?.add(directionalLight1);
    this.scene?.add(directionalLight2);
  }

  setupControls() {
    if (!this.camera || !this.controlUI) return;

    this.controlsService = new ControlsService({
      camera: this.camera,
      domElement: this.canvasEl,
      controlUI: this.controlUI,
      initControl: this.control,
    });
  }

  async setupModel() {
    const loadingManager = this.generateLoadingManager();
    const worldMap = new WorldMapSphere({ loadingManager });

    await worldMap.init();
    if (this.stopRender) return;

    this.scene?.add(worldMap.model!);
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

  changeControl(control: ControlType) {
    this.control = control;
    this.controlsService.changeControlHelper(control);
  }

  update() {
    this.controlsService.update();
  }

  dispose() {
    super.dispose();
    this.stopRender = true;
    this.controlsService.dispose();
  }
}

export default CameraControlsProject;
