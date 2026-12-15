import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helpers/Model";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "./LightsProject.constants";
import type { ConstructorProps } from "@/types/project";
import type { LightType } from "./LightsProject.types";
import LightsManager from "./helpers/LightsManager";

@RenderLoop()
class LightsProject extends BaseProject {
  declare private light: LightType;
  declare private lightsManager: LightsManager;

  constructor({ canvasEl, controlUI }: Required<ConstructorProps>) {
    super({ canvasEl, controlUI });
  }

  init() {
    this.light = LIGHTS.ambient;
    super.init();
  }

  setupLight() {
    if (!this.controlUI || !this.scene) return;

    this.lightsManager = new LightsManager({
      scene: this.scene,
      controlUI: this.controlUI,
      initLight: this.light,
    });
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
    this.lightsManager.changeLightService(light);
  }

  update() {
    this.lightsManager.update();
  }

  dispose() {
    super.dispose();
    this.lightsManager.dispose();
  }
}

export default LightsProject;
