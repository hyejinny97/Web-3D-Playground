import * as THREE from "three";
import type { HemisphereLightServiceType } from "../LightsProject.types";
import { LIGHTS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";

const GROUP_NAME = LIGHTS.hemisphere;

const DEFAULT_OPTIONS = {
  color: new THREE.Color("red"),
  groundColor: new THREE.Color("yellow"),
  intensity: 1,
} as const;

class HemisphereLightService implements HemisphereLightServiceType {
  private _name = LIGHTS.hemisphere;
  private _light = new THREE.HemisphereLight();
  private _lightHelper = new THREE.HemisphereLightHelper(this._light, 1);
  private controlUI: ControlUIType;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
    this.initLight();
  }

  get name() {
    return this._name;
  }

  get light(): Readonly<THREE.HemisphereLight> {
    return this._light;
  }

  get lightHelper(): Readonly<THREE.HemisphereLightHelper> {
    return this._lightHelper;
  }

  private initLight() {
    Object.keys(DEFAULT_OPTIONS).forEach((key) => {
      const name = key as keyof typeof DEFAULT_OPTIONS;
      this.updateLight(name, DEFAULT_OPTIONS[name]);
    });
  }

  private updateLight<K extends keyof THREE.HemisphereLight>(
    name: K,
    value: THREE.HemisphereLight[K],
  ) {
    this._light[name] = value;
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "color",
        label: "skyColor",
        initValue: `#${DEFAULT_OPTIONS.color.getHexString()}`,
        update: (value) => this.updateLight("color", new THREE.Color(value)),
      },
      {
        type: "color",
        label: "groundColor",
        initValue: `#${DEFAULT_OPTIONS.groundColor.getHexString()}`,
        update: (value) =>
          this.updateLight("groundColor", new THREE.Color(value)),
      },
      {
        type: "range",
        label: "intensity",
        min: 0,
        max: 2,
        step: 0.1,
        initValue: DEFAULT_OPTIONS.intensity,
        update: (value) => this.updateLight("intensity", value),
      },
    ]);
  }

  reset() {
    this.controlUI.removeGroup(GROUP_NAME);
    this.initLight();
  }

  visible() {
    this._light.visible = true;
    this._lightHelper.visible = true;
  }

  invisible() {
    this._light.visible = false;
    this._lightHelper.visible = false;
  }

  update() {
    this._lightHelper.update();
  }
}

export default HemisphereLightService;
