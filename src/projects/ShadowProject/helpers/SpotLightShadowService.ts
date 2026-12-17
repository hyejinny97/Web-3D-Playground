import * as THREE from "three";
import { DEFAULT_LIGHT_OPTIONS, LIGHTS } from "../ShadowProject.constants";
import type { ControlUIType } from "@/types/project";
import LightShadowService from "./LightShadowService";
import type { LightOptionType } from "../ShadowProject.types";

interface SpotLightOptionType {
  distance: number;
  angle: number;
  penumbra: number;
}

const DEFAULT_SPOT_LIGHT_OPTIONS = {
  ...DEFAULT_LIGHT_OPTIONS,
  distance: 0,
  angle: Math.PI / 4,
  penumbra: 0,
} as const;

class SpotLightShadowService extends LightShadowService<
  THREE.SpotLight,
  THREE.SpotLightHelper
> {
  protected _name = LIGHTS.spot;

  protected _light = new THREE.SpotLight(undefined, 20);
  protected _lightHelper = new THREE.SpotLightHelper(
    this._light,
    new THREE.Color("white"),
  );
  protected _lightShadowCameraHelper = new THREE.CameraHelper(
    this._light.shadow.camera,
  );

  protected defaultLightOptions = DEFAULT_SPOT_LIGHT_OPTIONS;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    super({ controlUI });
    this._light.castShadow = true;
    this.initLight();
  }

  protected updateLightProperty<
    K extends keyof (LightOptionType & SpotLightOptionType),
  >(name: K, value: (LightOptionType & SpotLightOptionType)[K]): void {
    switch (name) {
      case "distance":
        if (typeof value === "number") this._light.distance = value;
        break;
      case "angle":
        if (typeof value === "number") this._light.angle = value;
        break;
      case "penumbra":
        if (typeof value === "number") this._light.penumbra = value;
        break;
      default:
        super.updateLightProperty(name, value);
    }
  }

  protected createLightControlUI() {
    super.createLightControlUI();
    this.controlUI.add(this.groupName.light, [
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
    ]);
  }
}

export default SpotLightShadowService;
