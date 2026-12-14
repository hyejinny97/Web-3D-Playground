import * as THREE from "three";
import LightService from "./LightService";
import { LIGHTS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";

const DEFAULT_LIGHT_OPTIONS = {
  color: new THREE.Color("red"),
  groundColor: new THREE.Color("yellow"),
  intensity: 1,
} as const;

class HemisphereLightService extends LightService<THREE.HemisphereLight> {
  protected _name = LIGHTS.hemisphere;
  protected lightGroupName = LIGHTS.hemisphere;

  protected _light = new THREE.HemisphereLight();
  protected _lightHelper = new THREE.HemisphereLightHelper(this._light, 1);

  protected defaultLightOptions = DEFAULT_LIGHT_OPTIONS;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    super({ controlUI });
    this.initLight();
  }

  protected createLightControlUI() {
    this.controlUI.add(this.lightGroupName, [
      {
        type: "color",
        label: "skyColor",
        initValue: `#${this.defaultLightOptions.color.getHexString()}`,
        update: (value) =>
          this.updateLightProperty("color", new THREE.Color(value)),
      },
      {
        type: "color",
        label: "groundColor",
        initValue: `#${this.defaultLightOptions.groundColor.getHexString()}`,
        update: (value) =>
          this.updateLightProperty("groundColor", new THREE.Color(value)),
      },
      {
        type: "range",
        label: "intensity",
        min: 0,
        max: 2,
        step: 0.1,
        initValue: this.defaultLightOptions.intensity,
        update: (value) => this.updateLightProperty("intensity", value),
      },
    ]);
  }
}

export default HemisphereLightService;
