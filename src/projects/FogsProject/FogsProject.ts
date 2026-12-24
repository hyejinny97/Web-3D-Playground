import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helper/Model";
import CameraZoomHelper from "@/helpers/CameraZoomHelper";
import type { ConstructorProps } from "@/types/project";
import type { FogType } from "./FogsProject.types";
import { FOGS } from "./FogsProject.constants";
import FogManager from "./helper/FogManager";

@RenderLoop()
class FogsProject extends BaseProject {
  declare private model: Model;
  declare private fogManager: FogManager;
  declare private fog: FogType;

  constructor({ canvasEl, controlUI }: Required<ConstructorProps>) {
    super({ canvasEl, controlUI });
    this.fog = FOGS.fog1;
    this.setupScene();
    this.setupLight();
    this.setupModel();
  }

  init() {
    this.setupRenderer();
    this.setupCamera();
    this.setupControls();
    this.setupResizeObserver();
  }

  setupScene() {
    super.setupScene();
    if (!this.scene || !this.controlUI) return;

    this.fogManager = new FogManager({
      scene: this.scene,
      controlUI: this.controlUI,
    });
    this.fogManager.setFogToScene(this.fog);
  }

  setupModel() {
    if (!this.scene || !this.controlUI) return;

    this.model = new Model({ controlUI: this.controlUI });
    this.model.createControlUI();
    this.scene.add(this.model.root);

    const zoomHelper = new CameraZoomHelper(this.camera!);
    zoomHelper.fit({ obj: this.scene! });
  }

  changeFog(fog: FogType) {
    this.fog = fog;
    this.model.reset();

    this.fogManager.setFogToScene(fog);
    this.model.createControlUI();
  }

  update(time: number) {
    this.model?.update(time);
    this.fogManager.update();
  }
}

export default FogsProject;
