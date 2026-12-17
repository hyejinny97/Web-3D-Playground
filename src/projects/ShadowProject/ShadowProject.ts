import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helpers/Model";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "./ShadowProject.constants";
import type { ConstructorProps } from "@/types/project";
import type { LightType } from "./ShadowProject.types";
import LightsShadowManager from "./helpers/LightsShadowManager";

@RenderLoop()
class ShadowProject extends BaseProject {
  declare private model: Model;
  declare private light: LightType;
  declare private lightsShadowManager: LightsShadowManager;

  constructor({ canvasEl, controlUI }: Required<ConstructorProps>) {
    super({ canvasEl, controlUI });
  }

  init() {
    this.light = LIGHTS.directional;
    super.init();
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
      this.camera.position.set(0, SPHERE_RADIUS * 4, PLANE_SIZE.height * 1.2);
    }
  }

  setupControls() {
    super.setupControls();
    if (this.controls) {
      this.controls.target.set(0, SPHERE_RADIUS * 3, 0);
      this.controls.update();
    }
  }

  setupLight() {
    if (!this.controlUI || !this.scene) return;

    this.lightsShadowManager = new LightsShadowManager({
      scene: this.scene,
      controlUI: this.controlUI,
      initLight: this.light,
    });
  }

  setupModel() {
    this.model = new Model();
    this.scene?.add(this.model.root);
  }

  changeLight(light: LightType) {
    this.light = light;
    this.lightsShadowManager.changeShadowService(light);

    if (light === LIGHTS.point) this.model.showWall();
    else this.model.hideWall();
  }

  update() {
    this.lightsShadowManager.update();
  }

  dispose() {
    super.dispose();
    this.lightsShadowManager.dispose();
  }
}

export default ShadowProject;
