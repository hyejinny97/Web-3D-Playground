import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helper/Model";
import CameraZoomHelper from "@/helpers/CameraZoomHelper";
import Fog1Service from "./helper/Fog1Service";
import type { ConstructorProps } from "@/types/project";
import type { FogType } from "./FogsProject.types";
import { FOGS } from "./FogsProject.constants";

@RenderLoop()
class FogsProject extends BaseProject {
  declare private model: Model;
  declare private fog1Service: Fog1Service;
  declare private fog: FogType;

  constructor({ canvasEl, controlUI }: Required<ConstructorProps>) {
    super({ canvasEl, controlUI });
    this.fog = FOGS.fog1;
  }

  setupScene() {
    super.setupScene();
    if (!this.scene || !this.controlUI) return;

    this.fog1Service = new Fog1Service({ controlUI: this.controlUI });
    this.fog1Service.createControlUI();

    this.scene.fog = this.fog1Service.fog;
    this.scene.background = this.fog1Service.fog.color;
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
  }

  update(time: number) {
    this.model?.update(time);
    if (this.scene && this.fog1Service) {
      this.scene.background = this.fog1Service.fog.color;
    }
  }

  dispose() {
    super.dispose();
    this.fog1Service.reset();
    this.model.reset();
  }
}

export default FogsProject;
