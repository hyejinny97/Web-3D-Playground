import * as THREE from "three";
import type {
  LightOptionType,
  SpotLightServiceType,
} from "../BeamProjectorProject.types";
import type { ControlUIType } from "@/types/project";
import { PLANE_SIZE } from "../BeamProjectorProject.constants";

const DEFAULT_LIGHT_OPTIONS = {
  distance: 0,
  angle: Math.PI / 4,
  penumbra: 0,
  positionX: 0,
  positionY: 6,
  positionZ: 0,
  showHelper: false,
} as const;

const GROUP_NAME = "SpotLight" as const;

class SpotLightService implements SpotLightServiceType {
  private controlUI: ControlUIType;
  private _light = new THREE.SpotLight(undefined, 20);
  private _lightHelper = new THREE.SpotLightHelper(this._light);

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
    this._light.castShadow = true;
    this.initLight();
  }

  get light(): Readonly<THREE.SpotLight> {
    return this._light;
  }

  get lightHelper(): Readonly<THREE.SpotLightHelper> {
    return this._lightHelper;
  }

  private initLight() {
    Object.keys(DEFAULT_LIGHT_OPTIONS).forEach((key) => {
      const name = key as keyof LightOptionType;
      this.updateLightProperty(name, DEFAULT_LIGHT_OPTIONS[name]);
    });
  }

  private updateLightProperty<K extends keyof LightOptionType>(
    name: K,
    value: LightOptionType[K],
  ) {
    if (typeof value === "boolean") {
      if (name === "showHelper") this._lightHelper.visible = value;
      return;
    }

    switch (name) {
      case "positionX":
        this._light.position.x = value;
        break;
      case "positionY":
        this._light.position.y = value;
        break;
      case "positionZ":
        this._light.position.z = value;
        break;
      case "distance":
        this._light.distance = value;
        break;
      case "angle":
        this._light.angle = value;
        break;
      case "penumbra":
        this._light.penumbra = value;
        break;
    }
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "range",
        label: "distance",
        min: 0,
        max: 10,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.distance,
        update: (value) => this.updateLightProperty("distance", value),
      },
      {
        type: "range",
        label: "angle",
        min: 0,
        max: THREE.MathUtils.radToDeg(Math.PI / 2),
        step: 1,
        initValue: THREE.MathUtils.radToDeg(DEFAULT_LIGHT_OPTIONS.angle),
        update: (value) =>
          this.updateLightProperty("angle", THREE.MathUtils.degToRad(value)),
      },
      {
        type: "range",
        label: "penumbra",
        min: 0,
        max: 1,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.penumbra,
        update: (value) => this.updateLightProperty("penumbra", value),
      },
      {
        type: "range",
        label: "positionX",
        min: -PLANE_SIZE.width / 2,
        max: PLANE_SIZE.width / 2,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.positionX,
        update: (value) => this.updateLightProperty("positionX", value),
      },
      {
        type: "range",
        label: "positionY",
        min: 0,
        max: 8,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.positionY,
        update: (value) => this.updateLightProperty("positionY", value),
      },
      {
        type: "range",
        label: "positionZ",
        min: -PLANE_SIZE.height / 2,
        max: PLANE_SIZE.height / 2,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.positionZ,
        update: (value) => this.updateLightProperty("positionZ", value),
      },
      {
        type: "checkbox",
        label: "showHelper",
        initValue: DEFAULT_LIGHT_OPTIONS.showHelper,
        update: (value) => this.updateLightProperty("showHelper", value),
      },
    ]);
  }

  reset() {
    this.controlUI.removeGroup(GROUP_NAME);
    this.initLight();
  }

  update() {
    this._lightHelper.update();
  }
}

export default SpotLightService;
