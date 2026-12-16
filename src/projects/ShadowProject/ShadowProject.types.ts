import * as THREE from "three";
import type { LIGHTS } from "./ShadowProject.constants";

export type LightType = (typeof LIGHTS)[keyof typeof LIGHTS];

export interface ModelType {
  root: THREE.Object3D;
}

export type LightHelperType = THREE.Object3D & {
  dispose: () => void;
  update: () => void;
};

export interface LightShadowServiceType {
  name: LightType;
  light: THREE.Light;
  lightHelper: LightHelperType;
  lightShadowCameraHelper: THREE.CameraHelper;
  createControlUI: () => void;
  reset: () => void;
  visible: () => void;
  invisible: () => void;
  update: () => void;
}

export interface DirectionalLightShadowServiceType extends LightShadowServiceType {
  light: THREE.DirectionalLight;
  lightHelper: THREE.DirectionalLightHelper;
}

export interface LightShadowOptionType {
  mapSize: number;
  radius: number;
}

export interface LightShadowCameraOptionType {
  near: number;
  far: number;
  showCameraHelper: boolean;
}

export interface LightOptionType {
  positionX: number;
  positionY: number;
  positionZ: number;
  showLightHelper: boolean;
}
