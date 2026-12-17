import * as THREE from "three";
import { LIGHTS, PLANE_SIZE } from "../ShadowProject.constants";
import type { ControlUIType } from "@/types/project";
import LightShadowService from "./LightShadowService";

class DirectionalLightShadowService extends LightShadowService<
  THREE.DirectionalLight,
  THREE.DirectionalLightHelper
> {
  protected _name = LIGHTS.directional;

  protected _light = new THREE.DirectionalLight();
  protected _lightHelper = new THREE.DirectionalLightHelper(this._light, 1);
  protected _lightShadowCameraHelper = new THREE.CameraHelper(
    this._light.shadow.camera,
  );

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    super({ controlUI });
    this._light.castShadow = true;
    this.initLight();
    this.initLightShadowCamera();
  }

  private initLightShadowCamera() {
    this._light.shadow.camera.left = -PLANE_SIZE.height / 2;
    this._light.shadow.camera.right = PLANE_SIZE.height / 2;
    this._light.shadow.camera.top = PLANE_SIZE.width / 2;
    this._light.shadow.camera.bottom = -PLANE_SIZE.width / 2;
    this._light.shadow.camera.updateProjectionMatrix();
  }
}

export default DirectionalLightShadowService;
