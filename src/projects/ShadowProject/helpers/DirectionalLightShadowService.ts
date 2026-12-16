import * as THREE from "three";
import type {
  LightOptionType,
  DirectionalLightShadowServiceType,
  LightShadowOptionType,
  LightShadowCameraOptionType,
} from "../ShadowProject.types";
import { LIGHTS, PLANE_SIZE, SPHERE_RADIUS } from "../ShadowProject.constants";
import type { ControlUIType } from "@/types/project";

const DEFAULT_SHADOW_OPTIONS = {
  mapSize: Math.pow(2, 9),
  radius: 1,
} as const;

const DEFAULT_SHADOW_CAMERA_OPTIONS = {
  near: 1,
  far: 10,
  showCameraHelper: true,
} as const;

const DEFAULT_LIGHT_OPTIONS = {
  positionX: PLANE_SIZE.width / 5,
  positionY: SPHERE_RADIUS * 6,
  positionZ: -PLANE_SIZE.height / 6,
  showLightHelper: true,
} as const;

class DirectionalLightShadowService implements DirectionalLightShadowServiceType {
  private controlUI: ControlUIType;
  private _name = LIGHTS.directional;
  private groupName = {
    shadow: "Light Shadow",
    camera: "Light Shadow Camera",
    light: `Light - ${LIGHTS.directional}`,
  } as const;

  private _light = new THREE.DirectionalLight();
  private _lightHelper = new THREE.DirectionalLightHelper(this._light, 1);
  private _lightShadowCameraHelper = new THREE.CameraHelper(
    this._light.shadow.camera,
  );

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
    this._light.castShadow = true;
    this.initLight();
    this.initLightShadowCamera();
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

  get lightShadowCameraHelper(): Readonly<THREE.CameraHelper> {
    return this._lightShadowCameraHelper;
  }

  private initLight() {
    Object.keys(DEFAULT_SHADOW_OPTIONS).forEach((key) => {
      const name = key as keyof LightShadowOptionType;
      this.updateLightShadowProperty(name, DEFAULT_SHADOW_OPTIONS[name]);
    });

    Object.keys(DEFAULT_SHADOW_CAMERA_OPTIONS).forEach((key) => {
      const name = key as keyof LightShadowCameraOptionType;
      this.updateLightShadowCameraProperty(
        name,
        DEFAULT_SHADOW_CAMERA_OPTIONS[name],
      );
    });

    Object.keys(DEFAULT_LIGHT_OPTIONS).forEach((key) => {
      const name = key as keyof LightOptionType;
      this.updateLightProperty(name, DEFAULT_LIGHT_OPTIONS[name]);
    });
  }

  private initLightShadowCamera() {
    this._light.shadow.camera.left = -PLANE_SIZE.height / 2;
    this._light.shadow.camera.right = PLANE_SIZE.height / 2;
    this._light.shadow.camera.top = PLANE_SIZE.width / 2;
    this._light.shadow.camera.bottom = -PLANE_SIZE.width / 2;
    this._light.shadow.camera.updateProjectionMatrix();
  }

  private updateLightShadowProperty<K extends keyof LightShadowOptionType>(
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

  private updateLightShadowCameraProperty<
    K extends keyof LightShadowCameraOptionType,
  >(name: K, value: LightShadowCameraOptionType[K]) {
    if (typeof value === "boolean") {
      this._lightShadowCameraHelper.visible = value;
      return;
    }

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

  private updateLightProperty<K extends keyof LightOptionType>(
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

  private createLightShadowControlUI() {
    this.controlUI.add(this.groupName.shadow, [
      {
        type: "range",
        label: "mapSize",
        min: Math.pow(2, 7),
        max: Math.pow(2, 11),
        step: 10,
        initValue: DEFAULT_SHADOW_OPTIONS.mapSize,
        update: (value) => this.updateLightShadowProperty("mapSize", value),
      },
      {
        type: "range",
        label: "radius",
        min: 0.1,
        max: 5,
        step: 0.1,
        initValue: DEFAULT_SHADOW_OPTIONS.radius,
        update: (value) => this.updateLightShadowProperty("radius", value),
      },
    ]);
  }

  private createLightShadowCameraControlUI() {
    this.controlUI.add(this.groupName.camera, [
      {
        type: "range",
        label: "near",
        min: 0.1,
        max: 10,
        step: 0.1,
        initValue: DEFAULT_SHADOW_CAMERA_OPTIONS.near,
        update: (value) => this.updateLightShadowCameraProperty("near", value),
      },
      {
        type: "range",
        label: "far",
        min: 10,
        max: 20,
        step: 1,
        initValue: DEFAULT_SHADOW_CAMERA_OPTIONS.far,
        update: (value) => this.updateLightShadowCameraProperty("far", value),
      },
      {
        type: "checkbox",
        label: "showCameraHelper",
        initValue: DEFAULT_SHADOW_CAMERA_OPTIONS.showCameraHelper,
        update: (value) =>
          this.updateLightShadowCameraProperty("showCameraHelper", value),
      },
    ]);
  }

  private createLightControlUI() {
    this.controlUI.add(this.groupName.light, [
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
        max: SPHERE_RADIUS * 10,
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
        label: "showLightHelper",
        initValue: DEFAULT_LIGHT_OPTIONS.showLightHelper,
        update: (value) => this.updateLightProperty("showLightHelper", value),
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
    this._lightShadowCameraHelper.visible = true;
  }

  invisible() {
    this._light.visible = false;
    this._lightHelper.visible = false;
    this._lightShadowCameraHelper.visible = false;
  }

  update() {
    this._lightHelper.update();
    this._lightShadowCameraHelper.update();
  }
}

export default DirectionalLightShadowService;
