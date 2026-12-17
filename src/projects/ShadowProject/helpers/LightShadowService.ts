import * as THREE from "three";
import type { ControlUIType } from "@/types/project";
import type {
  LightHelperType,
  LightOptionType,
  LightShadowCameraOptionType,
  LightShadowOptionType,
  LightShadowServiceType,
  LightType,
} from "../ShadowProject.types";
import {
  DEFAULT_LIGHT_OPTIONS,
  DEFAULT_SHADOW_CAMERA_OPTIONS,
  DEFAULT_SHADOW_OPTIONS,
  PLANE_SIZE,
  SPHERE_RADIUS,
} from "../ShadowProject.constants";

abstract class LightShadowService<
  L extends THREE.Light & { shadow: THREE.LightShadow },
  H extends LightHelperType = LightHelperType,
> implements LightShadowServiceType {
  protected controlUI: ControlUIType;
  protected abstract _name: LightType;
  protected groupName = {
    shadow: "Light Shadow",
    camera: "Light Shadow Camera",
    light: "Light",
  };

  protected abstract _light: L;
  protected abstract _lightHelper: H;
  protected _lightShadowCameraHelper: THREE.CameraHelper | null = null;

  protected defaultShadowOptions: LightShadowOptionType =
    DEFAULT_SHADOW_OPTIONS;
  protected defaultShadowCameraOptions: LightShadowCameraOptionType =
    DEFAULT_SHADOW_CAMERA_OPTIONS;
  protected defaultLightOptions: LightOptionType = DEFAULT_LIGHT_OPTIONS;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
  }

  get name() {
    return this._name;
  }

  get light(): Readonly<L> {
    return this._light;
  }

  get lightHelper(): Readonly<H> {
    return this._lightHelper;
  }

  get lightShadowCameraHelper(): Readonly<THREE.CameraHelper> | null {
    return this._lightShadowCameraHelper;
  }

  protected initLight() {
    Object.keys(this.defaultShadowOptions).forEach((key) => {
      const name = key as keyof LightShadowOptionType;
      this.updateLightShadowProperty(name, this.defaultShadowOptions[name]);
    });

    Object.keys(this.defaultShadowCameraOptions).forEach((key) => {
      const name = key as keyof LightShadowCameraOptionType;
      this.updateLightShadowCameraProperty(
        name,
        this.defaultShadowCameraOptions[name],
      );
    });

    Object.keys(this.defaultLightOptions).forEach((key) => {
      const name = key as keyof LightOptionType;
      this.updateLightProperty(name, this.defaultLightOptions[name]);
    });
  }

  protected updateLightShadowProperty<K extends keyof LightShadowOptionType>(
    name: K,
    value: LightShadowOptionType[K],
  ) {
    switch (name) {
      case "mapSize":
        this._light.shadow.mapSize.set(value, value);
        if (this._light.shadow.map) {
          this._light.shadow.map.dispose();
          this._light.shadow.map = null;
        }
        break;
      case "radius":
        this._light.shadow.radius = value;
        break;
    }
  }

  protected updateLightShadowCameraProperty<
    K extends keyof LightShadowCameraOptionType,
  >(name: K, value: LightShadowCameraOptionType[K]) {
    if (value === undefined) return;
    if (typeof value === "boolean") {
      if (this._lightShadowCameraHelper) {
        this._lightShadowCameraHelper.visible = value;
      }
      return;
    }

    if (
      !(this._light.shadow.camera instanceof THREE.OrthographicCamera) &&
      !(this._light.shadow.camera instanceof THREE.PerspectiveCamera)
    )
      return;

    switch (name) {
      case "near":
        this._light.shadow.camera.near = value;
        break;
      case "far":
        this._light.shadow.camera.far = value;
        break;
    }
    this._light.shadow.camera.updateProjectionMatrix();
  }

  protected updateLightProperty<K extends keyof LightOptionType>(
    name: K,
    value: LightOptionType[K],
  ) {
    if (typeof value === "boolean") {
      this._lightHelper.visible = value;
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
    }
  }

  createControlUI() {
    this.createLightShadowControlUI();
    this.createLightShadowCameraControlUI();
    this.createLightControlUI();
  }

  protected createLightShadowControlUI() {
    this.controlUI.add(this.groupName.shadow, [
      {
        type: "range",
        label: "mapSize",
        min: Math.pow(2, 7),
        max: Math.pow(2, 11),
        step: 10,
        initValue: this.defaultShadowOptions.mapSize,
        update: (value) => this.updateLightShadowProperty("mapSize", value),
      },
      {
        type: "range",
        label: "radius",
        min: 0.1,
        max: 5,
        step: 0.1,
        initValue: this.defaultShadowOptions.radius,
        update: (value) => this.updateLightShadowProperty("radius", value),
      },
    ]);
  }

  protected createLightShadowCameraControlUI() {
    if (this.defaultShadowCameraOptions.showHelper) {
      this.controlUI.add(this.groupName.camera, [
        {
          type: "checkbox",
          label: "showHelper",
          initValue: this.defaultShadowCameraOptions.showHelper,
          update: (value) =>
            this.updateLightShadowCameraProperty("showHelper", value),
        },
      ]);
    }

    this.controlUI.add(this.groupName.camera, [
      {
        type: "range",
        label: "near",
        min: 0.1,
        max: 10,
        step: 0.1,
        initValue: this.defaultShadowCameraOptions.near,
        update: (value) => this.updateLightShadowCameraProperty("near", value),
      },
      {
        type: "range",
        label: "far",
        min: 10,
        max: 20,
        step: 1,
        initValue: this.defaultShadowCameraOptions.far,
        update: (value) => this.updateLightShadowCameraProperty("far", value),
      },
    ]);
  }

  protected createLightControlUI() {
    this.controlUI.add(this.groupName.light, [
      {
        type: "checkbox",
        label: "showHelper",
        initValue: this.defaultLightOptions.showHelper,
        update: (value) => this.updateLightProperty("showHelper", value),
      },
      {
        type: "range",
        label: "positionX",
        min: -PLANE_SIZE.width / 2,
        max: PLANE_SIZE.width / 2,
        step: 0.1,
        initValue: this.defaultLightOptions.positionX,
        update: (value) => this.updateLightProperty("positionX", value),
      },
      {
        type: "range",
        label: "positionY",
        min: 0,
        max: SPHERE_RADIUS * 10,
        step: 0.1,
        initValue: this.defaultLightOptions.positionY,
        update: (value) => this.updateLightProperty("positionY", value),
      },
      {
        type: "range",
        label: "positionZ",
        min: -PLANE_SIZE.height / 2,
        max: PLANE_SIZE.height / 2,
        step: 0.1,
        initValue: this.defaultLightOptions.positionZ,
        update: (value) => this.updateLightProperty("positionZ", value),
      },
    ]);
  }

  reset() {
    this.controlUI.removeGroup(this.groupName.shadow);
    this.controlUI.removeGroup(this.groupName.camera);
    this.controlUI.removeGroup(this.groupName.light);
    this.initLight();
  }

  visible() {
    this._light.visible = true;
    this._lightHelper.visible = true;
    if (this._lightShadowCameraHelper) {
      this._lightShadowCameraHelper.visible = true;
    }
  }

  invisible() {
    this._light.visible = false;
    this._lightHelper.visible = false;
    if (this._lightShadowCameraHelper) {
      this._lightShadowCameraHelper.visible = false;
    }
  }

  update() {
    this._lightHelper.update();
    if (this._lightShadowCameraHelper) {
      this._lightShadowCameraHelper.update();
    }
  }
}

export default LightShadowService;
