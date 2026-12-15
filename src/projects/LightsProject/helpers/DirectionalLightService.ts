import * as THREE from "three";
import LightService from "./LightService";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";

const DEFAULT_LIGHT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  intensity: 1,
} as const;

const DEFAULT_MATRIX_OPTIONS = {
  positionX: PLANE_SIZE.width / 5,
  positionY: SPHERE_RADIUS * 4.5,
  positionZ: PLANE_SIZE.height / 4,
  targetX: 0,
  targetY: 0,
  targetZ: 0,
} as const;

class DirectionalLightService extends LightService<
  THREE.DirectionalLight,
  THREE.DirectionalLightHelper
> {
  protected _name = LIGHTS.directional;
  protected lightGroupName = LIGHTS.directional;

  protected _light = new THREE.DirectionalLight();
  protected _lightHelper = new THREE.DirectionalLightHelper(this._light, 1);

  protected defaultLightOptions = DEFAULT_LIGHT_OPTIONS;
  protected defaultMatrixOptions = DEFAULT_MATRIX_OPTIONS;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    super({ controlUI });
    this.initLight();
  }
}

export default DirectionalLightService;
