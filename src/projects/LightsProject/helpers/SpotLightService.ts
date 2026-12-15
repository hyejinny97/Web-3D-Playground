import * as THREE from "three";
import LightService from "./LightService";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";

const DEFAULT_LIGHT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  intensity: 1,
  distance: 0,
  angle: Math.PI / 3,
  penumbra: 0,
  decay: 1,
} as const;

const DEFAULT_MATRIX_OPTIONS = {
  positionX: PLANE_SIZE.width / 5,
  positionY: SPHERE_RADIUS * 4.5,
  positionZ: PLANE_SIZE.height / 4,
  targetX: 0,
  targetY: 0,
  targetZ: 0,
} as const;

class SpotLightService extends LightService<
  THREE.SpotLight,
  THREE.SpotLightHelper
> {
  protected _name = LIGHTS.spot;
  protected lightGroupName = LIGHTS.spot;

  protected _light = new THREE.SpotLight();
  protected _lightHelper = new THREE.SpotLightHelper(this._light);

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
        label: "angle",
        min: 0,
        max: THREE.MathUtils.radToDeg(Math.PI / 2),
        step: 1,
        initValue: THREE.MathUtils.radToDeg(this.defaultLightOptions.angle),
        update: (value) =>
          this.updateLightProperty("angle", THREE.MathUtils.degToRad(value)),
      },
      {
        type: "range",
        label: "penumbra",
        min: 0,
        max: 1,
        step: 0.1,
        initValue: this.defaultLightOptions.penumbra,
        update: (value) => this.updateLightProperty("penumbra", value),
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

export default SpotLightService;
