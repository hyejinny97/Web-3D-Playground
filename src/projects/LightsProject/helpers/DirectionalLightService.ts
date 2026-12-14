import * as THREE from "three";
import type {
  DirectionalLightServiceType,
  MatrixPropertyType,
} from "../LightsProject.types";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";

const GROUP_NAME = LIGHTS.directional;

const DEFAULT_LIGHT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  intensity: 1,
} as const;

const DEFAULT_MATRIX_OPTIONS = {
  positionX: PLANE_SIZE.width / 4,
  positionY: SPHERE_RADIUS * 4,
  positionZ: PLANE_SIZE.height / 4,
  targetX: 0,
  targetY: 0,
  targetZ: 0,
} as const;

class DirectionalLightService implements DirectionalLightServiceType {
  private _name = LIGHTS.directional;
  private _light = new THREE.DirectionalLight();
  private _lightHelper = new THREE.DirectionalLightHelper(this._light, 1);
  private controlUI: ControlUIType;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
    this.initLight();
  }

  get name() {
    return this._name;
  }

  get light(): Readonly<THREE.DirectionalLight> {
    return this._light;
  }

  get lightHelper(): Readonly<THREE.DirectionalLightHelper> {
    return this._lightHelper;
  }

  private initLight() {
    Object.keys(DEFAULT_LIGHT_OPTIONS).forEach((key) => {
      const name = key as keyof typeof DEFAULT_LIGHT_OPTIONS;
      this.updateLightProperty(name, DEFAULT_LIGHT_OPTIONS[name]);
    });
    Object.keys(DEFAULT_MATRIX_OPTIONS).forEach((key) => {
      const name = key as keyof typeof DEFAULT_MATRIX_OPTIONS;
      this.updateMatrixProperty(name, DEFAULT_MATRIX_OPTIONS[name]);
    });
  }

  private updateLightProperty<K extends keyof THREE.DirectionalLight>(
    name: K,
    value: THREE.DirectionalLight[K],
  ) {
    this._light[name] = value;
  }

  private updateMatrixProperty(name: keyof MatrixPropertyType, value: number) {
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
      case "targetX":
        this._light.target.position.x = value;
        break;
      case "targetY":
        this._light.target.position.y = value;
        break;
      case "targetZ":
        this._light.target.position.z = value;
        break;
    }
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "color",
        label: "color",
        initValue: `#${DEFAULT_LIGHT_OPTIONS.color.getHexString()}`,
        update: (value) =>
          this.updateLightProperty("color", new THREE.Color(value)),
      },
      {
        type: "range",
        label: "intensity",
        min: 0,
        max: 2,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.intensity,
        update: (value) => this.updateLightProperty("intensity", value),
      },
    ]);

    this.controlUI.add(GROUP_NAME, [
      {
        type: "range",
        label: "positionX",
        min: -PLANE_SIZE.width / 2,
        max: PLANE_SIZE.width / 2,
        step: 0.1,
        initValue: DEFAULT_MATRIX_OPTIONS.positionX,
        update: (value) => this.updateMatrixProperty("positionX", value),
      },
      {
        type: "range",
        label: "positionY",
        min: -SPHERE_RADIUS * 5,
        max: SPHERE_RADIUS * 5,
        step: 0.1,
        initValue: DEFAULT_MATRIX_OPTIONS.positionY,
        update: (value) => this.updateMatrixProperty("positionY", value),
      },
      {
        type: "range",
        label: "positionZ",
        min: -PLANE_SIZE.height / 2,
        max: PLANE_SIZE.height / 2,
        step: 0.1,
        initValue: DEFAULT_MATRIX_OPTIONS.positionZ,
        update: (value) => this.updateMatrixProperty("positionZ", value),
      },
      {
        type: "range",
        label: "targetX",
        min: -PLANE_SIZE.width / 2,
        max: PLANE_SIZE.width / 2,
        step: 0.1,
        initValue: DEFAULT_MATRIX_OPTIONS.targetX,
        update: (value) => this.updateMatrixProperty("targetX", value),
      },
      {
        type: "range",
        label: "targetY",
        min: -SPHERE_RADIUS * 5,
        max: SPHERE_RADIUS * 5,
        step: 0.1,
        initValue: DEFAULT_MATRIX_OPTIONS.targetY,
        update: (value) => this.updateMatrixProperty("targetY", value),
      },
      {
        type: "range",
        label: "targetZ",
        min: -PLANE_SIZE.height / 2,
        max: PLANE_SIZE.height / 2,
        step: 0.1,
        initValue: DEFAULT_MATRIX_OPTIONS.targetZ,
        update: (value) => this.updateMatrixProperty("targetZ", value),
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

export default DirectionalLightService;
