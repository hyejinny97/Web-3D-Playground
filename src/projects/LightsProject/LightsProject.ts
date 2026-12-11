import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helpers/Model";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "./LightsProject.constants";
import type { ConstructorProps } from "@/types/project";
import AmbientLightService from "./helpers/AmbientLightService";
import type { LightType } from "./LightsProject.types";

@RenderLoop()
class LightsProject extends BaseProject {
  declare private light: LightType;

  constructor({ canvasEl, controlUI }: Required<ConstructorProps>) {
    super({ canvasEl, controlUI });
  }

  init() {
    this.light = LIGHTS.ambient;
    super.init();
  }

  setupLight() {
    if (!this.controlUI || !this.scene) return;
    const lightService = new AmbientLightService({ controlUI: this.controlUI });
    lightService.createControlUI();
    this.scene.add(lightService.light);
  }

  setupCamera() {
    super.setupCamera();
    if (this.camera) {
      this.camera.position.set(
        0,
        SPHERE_RADIUS * 2,
        PLANE_SIZE.height / 2 + PLANE_SIZE.height ** 0.5,
      );
    }
  }

  setupControls() {
    super.setupControls();
    if (this.controls) {
      this.controls.target.set(0, SPHERE_RADIUS * 2, 0);
      this.controls.update();
    }
  }

  setupModel() {
    const model = new Model();
    this.scene?.add(model.root);
  }

  changeLight(light: LightType) {
    this.light = light;
  }
}

export default LightsProject;
