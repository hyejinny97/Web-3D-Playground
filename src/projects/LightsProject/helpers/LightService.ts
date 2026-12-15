import * as THREE from "three";
import type {
  LightHelperType,
  LightServiceType,
  LightType,
  MakeRequired,
  MatrixPropertyType,
} from "../LightsProject.types";
import { PLANE_SIZE, SPHERE_RADIUS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";
import type { ControlType } from "@/types/controls";

abstract class LightService<
  L extends THREE.Light & { target?: THREE.Object3D },
  H extends LightHelperType = LightHelperType,
> implements LightServiceType {
  protected controlUI: ControlUIType;
  protected abstract _name: LightType;
  protected abstract lightGroupName: string;
  protected matrixGroupName: string = "Transform";

  protected abstract _light: L;
  protected _lightHelper?: H;

  protected abstract defaultLightOptions: MakeRequired<
    L,
    "color" | "intensity"
  >;
  protected defaultMatrixOptions: {
    [K in keyof MatrixPropertyType]?: MatrixPropertyType[K];
  } = {};

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
  }

  get name() {
    return this._name;
  }

  get light(): Readonly<L> {
    return this._light;
  }

  get lightHelper(): Readonly<H> | undefined {
    return this._lightHelper;
  }

  protected initLight() {
    Object.assign(this._light, this.defaultLightOptions);
    Object.keys(this.defaultMatrixOptions).forEach((key) => {
      const name = key as keyof MatrixPropertyType;
      if (this.defaultMatrixOptions[name]) {
        this.updateMatrixProperty(name, this.defaultMatrixOptions[name]);
      }
    });
  }

  protected updateLightProperty<K extends keyof L>(name: K, value: L[K]) {
    this._light[name] = value;
  }

  protected updateMatrixProperty(
    name: keyof MatrixPropertyType,
    value: number,
  ) {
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
      case "rotationX":
        this._light.rotation.x = value;
        break;
      case "rotationY":
        this._light.rotation.y = value;
        break;
      case "rotationZ":
        this._light.rotation.z = value;
        break;
      case "targetX":
        if (this._light.target) {
          this._light.target.position.x = value;
        }
        break;
      case "targetY":
        if (this._light.target) {
          this._light.target.position.y = value;
        }
        break;
      case "targetZ":
        if (this._light.target) {
          this._light.target.position.z = value;
        }
        break;
    }
  }

  createControlUI() {
    this.createLightControlUI();
    this.createMatrixControlUI();
  }

  protected createLightControlUI() {
    this.controlUI.add(this.lightGroupName, [
      {
        type: "color",
        label: "color",
        initValue: `#${this.defaultLightOptions.color.getHexString()}`,
        update: (value) =>
          this.updateLightProperty("color", new THREE.Color(value)),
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

  protected createMatrixControlUI() {
    const defaultMatrixOptionKeys = Object.keys(this.defaultMatrixOptions);
    if (defaultMatrixOptionKeys.length === 0) return;

    const controlUIOptions: ControlType[] = [];
    defaultMatrixOptionKeys.forEach((key) => {
      const name = key as keyof MatrixPropertyType;
      switch (name) {
        case "positionX":
          controlUIOptions.push({
            type: "range",
            label: "positionX",
            min: -PLANE_SIZE.width / 2,
            max: PLANE_SIZE.width / 2,
            step: 0.1,
            initValue: this.defaultMatrixOptions.positionX!,
            update: (value) => this.updateMatrixProperty("positionX", value),
          });
          break;
        case "positionY":
          controlUIOptions.push({
            type: "range",
            label: "positionY",
            min: -SPHERE_RADIUS * 5,
            max: SPHERE_RADIUS * 5,
            step: 0.1,
            initValue: this.defaultMatrixOptions.positionY!,
            update: (value) => this.updateMatrixProperty("positionY", value),
          });
          break;
        case "positionZ":
          controlUIOptions.push({
            type: "range",
            label: "positionZ",
            min: -PLANE_SIZE.height / 2,
            max: PLANE_SIZE.height / 2,
            step: 0.1,
            initValue: this.defaultMatrixOptions.positionZ!,
            update: (value) => this.updateMatrixProperty("positionZ", value),
          });
          break;
        case "rotationX":
          controlUIOptions.push({
            type: "range",
            label: "rotationX",
            min: 0,
            max: 360,
            step: 1,
            initValue: THREE.MathUtils.radToDeg(
              this.defaultMatrixOptions.rotationX!,
            ),
            update: (value) =>
              this.updateMatrixProperty(
                "rotationX",
                THREE.MathUtils.degToRad(value),
              ),
          });
          break;
        case "rotationY":
          controlUIOptions.push({
            type: "range",
            label: "rotationY",
            min: 0,
            max: 360,
            step: 1,
            initValue: THREE.MathUtils.radToDeg(
              this.defaultMatrixOptions.rotationY!,
            ),
            update: (value) =>
              this.updateMatrixProperty(
                "rotationY",
                THREE.MathUtils.degToRad(value),
              ),
          });
          break;
        case "rotationZ":
          controlUIOptions.push({
            type: "range",
            label: "rotationZ",
            min: 0,
            max: 360,
            step: 1,
            initValue: THREE.MathUtils.radToDeg(
              this.defaultMatrixOptions.rotationZ!,
            ),
            update: (value) =>
              this.updateMatrixProperty(
                "rotationZ",
                THREE.MathUtils.degToRad(value),
              ),
          });
          break;
        case "targetX":
          controlUIOptions.push({
            type: "range",
            label: "targetX",
            min: -PLANE_SIZE.width / 2,
            max: PLANE_SIZE.width / 2,
            step: 0.1,
            initValue: this.defaultMatrixOptions.targetX!,
            update: (value) => this.updateMatrixProperty("targetX", value),
          });
          break;
        case "targetY":
          controlUIOptions.push({
            type: "range",
            label: "targetY",
            min: -SPHERE_RADIUS * 5,
            max: SPHERE_RADIUS * 5,
            step: 0.1,
            initValue: this.defaultMatrixOptions.targetY!,
            update: (value) => this.updateMatrixProperty("targetY", value),
          });
          break;
        case "targetZ":
          controlUIOptions.push({
            type: "range",
            label: "targetZ",
            min: -PLANE_SIZE.height / 2,
            max: PLANE_SIZE.height / 2,
            step: 0.1,
            initValue: this.defaultMatrixOptions.targetZ!,
            update: (value) => this.updateMatrixProperty("targetZ", value),
          });
          break;
      }
    });

    this.controlUI.add(this.matrixGroupName, controlUIOptions);
  }

  reset() {
    this.controlUI.removeGroup(this.lightGroupName);
    this.controlUI.removeGroup(this.matrixGroupName);
    this.initLight();
    if (this._light.target) {
      this._light.target.position.set(0, 0, 0);
    }
  }

  visible() {
    this._light.visible = true;
    if (this._lightHelper) {
      this._lightHelper.visible = true;
    }
  }

  invisible() {
    this._light.visible = false;
    if (this._lightHelper) {
      this._lightHelper.visible = false;
    }
  }

  update() {
    this._lightHelper?.update?.();
  }
}

export default LightService;
