import * as THREE from "three";
import LightService from "./LightService";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { RectAreaLightHelper } from "three/examples/jsm/Addons.js";

const DEFAULT_LIGHT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  intensity: 1,
  width: PLANE_SIZE.width / 3,
  height: PLANE_SIZE.height / 3,
} as const;

const DEFAULT_MATRIX_OPTIONS = {
  positionX: PLANE_SIZE.width / 5,
  positionY: SPHERE_RADIUS * 4.5,
  positionZ: PLANE_SIZE.height / 4,
  rotationX: 2 * Math.PI - Math.PI / 5,
  rotationY: 0,
  rotationZ: 0,
} as const;

class RectAreaLightService extends LightService<
  THREE.RectAreaLight,
  RectAreaLightHelper
> {
  protected _name = LIGHTS.rectArea;
  protected lightGroupName = LIGHTS.rectArea;

  protected _light = new THREE.RectAreaLight();
  protected _lightHelper = new RectAreaLightHelper(this._light);

  protected defaultLightOptions = DEFAULT_LIGHT_OPTIONS;
  protected defaultMatrixOptions = DEFAULT_MATRIX_OPTIONS;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    super({ controlUI });
    RectAreaLightUniformsLib.init();
    this.initLight();
  }

  protected createLightControlUI() {
    super.createLightControlUI();
    this.controlUI.add(this.lightGroupName, [
      {
        type: "range",
        label: "width",
        min: 0,
        max: PLANE_SIZE.width / 2,
        step: 0.1,
        initValue: this.defaultLightOptions.width,
        update: (value) => this.updateLightProperty("width", value),
      },
      {
        type: "range",
        label: "height",
        min: 0,
        max: PLANE_SIZE.height / 2,
        step: 0.1,
        initValue: this.defaultLightOptions.height,
        update: (value) => this.updateLightProperty("height", value),
      },
    ]);
  }
}

export default RectAreaLightService;
