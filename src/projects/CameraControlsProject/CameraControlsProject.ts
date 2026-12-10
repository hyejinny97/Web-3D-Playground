import * as THREE from "three";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import OrbitControlsService from "./helpers/OrbitControlsService";
import type {
  ControlType,
  LoadManagerType,
  OrbitControlsServiceType,
} from "./CameraControlsProject.types";
import type { ConstructorProps } from "@/types/project";
import WorldMapSphere from "./helpers/WorldMapSphere";

type CameraControlsProjectProps = Required<ConstructorProps> & {
  loadManager: LoadManagerType;
};

@RenderLoop()
class CameraControlsProject extends BaseProject {
  private loadManager: LoadManagerType;
  private stopRender = false;
  declare private controlService: OrbitControlsServiceType;

  constructor({
    canvasEl,
    controlUI,
    loadManager,
  }: CameraControlsProjectProps) {
    super({ canvasEl, controlUI });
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

    this.controlService = new OrbitControlsService({
      camera: this.camera,
      domElement: this.canvasEl,
      controlUI: this.controlUI,
    });

    this.controlService.createControlUI();
    this.controls = this.controlService.control;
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
    void control;
  }

  update() {
    this.controlService.update();
  }

  dispose() {
    super.dispose();
    this.stopRender = true;
    this.controlService.reset();
  }
}

export default CameraControlsProject;
