import * as THREE from "three";
import type { Fog1OptionType, Fog1ServiceType } from "../FogsProject.types";
import type { ControlUIType } from "@/types/project";
import { FOGS } from "../FogsProject.constants";

const DEFAULT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  near: 1,
  far: 5,
} as const;

const GROUP_NAME = FOGS.fog1;

class Fog1Service implements Fog1ServiceType {
  private controlUI: ControlUIType;
  private _fog = new THREE.Fog("#000000");

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
    this.initFog();
  }

  get fog(): Readonly<THREE.Fog> {
    return this._fog;
  }

  private initFog() {
    Object.keys(DEFAULT_OPTIONS).forEach((key) => {
      const prop = key as keyof Fog1OptionType;
      this.updateFog(prop, DEFAULT_OPTIONS[prop]);
    });
  }

  private updateFog<T extends keyof THREE.Fog>(prop: T, value: THREE.Fog[T]) {
    this._fog[prop] = value;
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "color",
        label: "color",
        initValue: `#${DEFAULT_OPTIONS.color.getHexString()}`,
        update: (value) => this.updateFog("color", new THREE.Color(value)),
      },
      {
        type: "range",
        label: "near",
        min: 0,
        max: 3,
        step: 0.1,
        initValue: DEFAULT_OPTIONS.near,
        update: (value) => {
          this.updateFog("near", value);
          this.updateFog("far", Math.max(this._fog.far, value));
        },
        listen: () => this._fog.near,
      },
      {
        type: "range",
        label: "far",
        min: 1,
        max: 10,
        step: 0.1,
        initValue: DEFAULT_OPTIONS.far,
        update: (value) => {
          this.updateFog("far", value);
          this.updateFog("near", Math.min(this._fog.near, value));
        },
        listen: () => this._fog.far,
      },
    ]);
  }

  reset() {
    this.controlUI.removeGroup(GROUP_NAME);
    this.initFog();
  }
}

export default Fog1Service;
