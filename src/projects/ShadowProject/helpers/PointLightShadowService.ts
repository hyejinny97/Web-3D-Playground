import * as THREE from "three";
import LightShadowService from "./LightShadowService";
import {
  DEFAULT_LIGHT_OPTIONS,
  DEFAULT_SHADOW_CAMERA_OPTIONS,
  LIGHTS,
} from "../ShadowProject.constants";
import type { LightOptionType } from "../ShadowProject.types";
import type { ControlUIType } from "@/types/project";

interface PointLightOptionType {
  distance: number;
}

const { showHelper, ...restShadowCameraOption } = DEFAULT_SHADOW_CAMERA_OPTIONS;
void showHelper;

const DEFAULT_POINT_LIGHT_OPTIONS = {
  ...DEFAULT_LIGHT_OPTIONS,
  distance: 0,
} as const;

class PointLightShadowService extends LightShadowService<
  THREE.PointLight,
  THREE.PointLightHelper
> {
  protected _name = LIGHTS.point;

  protected _light = new THREE.PointLight(undefined, 20);
  protected _lightHelper = new THREE.PointLightHelper(this._light, 1);

  protected defaultShadowCameraOptions = restShadowCameraOption;
  protected defaultLightOptions = DEFAULT_POINT_LIGHT_OPTIONS;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    super({ controlUI });
    this._light.castShadow = true;
    this.initLight();
  }

  protected updateLightProperty<
    K extends keyof (LightOptionType & PointLightOptionType),
  >(name: K, value: (LightOptionType & PointLightOptionType)[K]): void {
    switch (name) {
      case "distance":
        if (typeof value === "number") this._light.distance = value;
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
    ]);
  }
}

export default PointLightShadowService;
