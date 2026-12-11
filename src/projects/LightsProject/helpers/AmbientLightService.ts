import * as THREE from "three";
import type { AmbientLightServiceType } from "../LightsProject.types";
import { LIGHTS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";

const GROUP_NAME = LIGHTS.ambient;

const DEFAULT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  intensity: 1,
} as const;

class AmbientLightService implements AmbientLightServiceType {
  private _name = LIGHTS.ambient;
  private _light = new THREE.AmbientLight();
  private controlUI: ControlUIType;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
    this.initLight();
  }

  get name() {
    return this._name;
  }

  get light(): Readonly<THREE.AmbientLight> {
    return this._light;
  }

  private initLight() {
    Object.keys(DEFAULT_OPTIONS).forEach((key) => {
      const name = key as keyof typeof DEFAULT_OPTIONS;
      this.updateLight(name, DEFAULT_OPTIONS[name]);
    });
  }

  private updateLight<K extends keyof THREE.AmbientLight>(
    name: K,
    value: THREE.AmbientLight[K],
  ) {
    this._light[name] = value;
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "color",
        label: "color",
        initValue: `#${DEFAULT_OPTIONS.color.getHexString()}`,
        update: (value) => this.updateLight("color", new THREE.Color(value)),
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
  }

  invisible() {
    this._light.visible = false;
  }
}

export default AmbientLightService;
