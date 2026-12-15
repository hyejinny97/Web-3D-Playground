import * as THREE from "three";
import LightService from "./LightService";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";

const DEFAULT_LIGHT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  intensity: 1,
  distance: 0,
  decay: 1,
} as const;

const DEFAULT_MATRIX_OPTIONS = {
  positionX: PLANE_SIZE.width / 5,
  positionY: SPHERE_RADIUS * 4.5,
  positionZ: PLANE_SIZE.height / 4,
} as const;

class PointLightService extends LightService<
  THREE.PointLight,
  THREE.PointLightHelper
> {
  protected _name = LIGHTS.point;
  protected lightGroupName = LIGHTS.point;

  protected _light = new THREE.PointLight();
  protected _lightHelper = new THREE.PointLightHelper(this._light, 1);

  protected defaultLightOptions = DEFAULT_LIGHT_OPTIONS;
  protected defaultMatrixOptions = DEFAULT_MATRIX_OPTIONS;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    super({ controlUI });
    this.initLight();
  }

  protected createLightControlUI() {
    super.createLightControlUI();
    this.controlUI.add(this.lightGroupName, [
      {
        type: "range",
        label: "distance",
        min: 0,
        max: 10,
        step: 0.1,
        initValue: this.defaultLightOptions.distance,
        update: (value) => this.updateLightProperty("distance", value),
      },
      {
        type: "range",
        label: "decay",
        min: 0,
        max: 5,
        step: 0.1,
        initValue: this.defaultLightOptions.decay,
        update: (value) => this.updateLightProperty("decay", value),
      },
    ]);
  }
}

export default PointLightService;
