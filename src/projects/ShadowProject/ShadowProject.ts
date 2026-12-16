import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helpers/Model";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "./ShadowProject.constants";
import DirectionalLightShadowService from "./helpers/DirectionalLightShadowService";
import type { ConstructorProps } from "@/types/project";
import type { LightType } from "./ShadowProject.types";

@RenderLoop()
class ShadowProject extends BaseProject {
  declare private light: LightType;
  declare private lightShadowService: DirectionalLightShadowService;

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

    this.lightShadowService = new DirectionalLightShadowService({
      controlUI: this.controlUI,
    });

    this.lightShadowService.createControlUI();
    this.scene.add(this.lightShadowService.light);
    this.scene.add(this.lightShadowService.lightHelper);
    this.scene.add(this.lightShadowService.lightShadowCameraHelper);
  }

  setupModel() {
    const model = new Model();
    this.scene?.add(model.root);
  }

  changeLight(light: LightType) {
    this.light = light;
  }

  update() {
    this.lightShadowService.update();
  }

  dispose() {
    super.dispose();
    this.lightShadowService.light.shadow.dispose();
    this.lightShadowService.lightHelper.dispose();
    this.lightShadowService.lightShadowCameraHelper.dispose();
    this.scene?.remove(this.lightShadowService.light);
    this.scene?.remove(this.lightShadowService.lightHelper);
    this.scene?.remove(this.lightShadowService.lightShadowCameraHelper);
  }
}

export default ShadowProject;
