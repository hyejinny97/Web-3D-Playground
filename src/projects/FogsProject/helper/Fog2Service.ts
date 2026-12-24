import * as THREE from "three";
import type { Fog2OptionType, Fog2ServiceType } from "../FogsProject.types";
import type { ControlUIType } from "@/types/project";
import { FOGS } from "../FogsProject.constants";

const DEFAULT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  density: 0.2,
} as const;

const GROUP_NAME = FOGS.fog2;

class Fog2Service implements Fog2ServiceType {
  private controlUI: ControlUIType;
  private _fog = new THREE.FogExp2("#000000");

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
    this.initFog();
  }

  get fog(): Readonly<THREE.FogExp2> {
    return this._fog;
  }

  private initFog() {
    Object.keys(DEFAULT_OPTIONS).forEach((key) => {
      const prop = key as keyof Fog2OptionType;
      this.updateFog(prop, DEFAULT_OPTIONS[prop]);
    });
  }

  private updateFog<T extends keyof THREE.FogExp2>(
    prop: T,
    value: THREE.FogExp2[T],
  ) {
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
        label: "density",
        min: 0,
        max: 1,
        step: 0.01,
        initValue: DEFAULT_OPTIONS.density,
        update: (value) => this.updateFog("density", value),
      },
    ]);
  }

  reset() {
    this.controlUI.removeGroup(GROUP_NAME);
    this.initFog();
  }
}

export default Fog2Service;
