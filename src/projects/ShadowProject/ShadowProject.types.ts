import * as THREE from "three";
import type { LIGHTS } from "./ShadowProject.constants";

export type LightType = (typeof LIGHTS)[keyof typeof LIGHTS];

export interface ModelType {
  root: THREE.Object3D;
  showWall: () => void;
  hideWall: () => void;
}

export type LightHelperType = THREE.Object3D & {
  dispose: () => void;
  update: () => void;
};

export interface LightShadowServiceType {
  name: LightType;
  light: THREE.Light & { shadow: THREE.LightShadow };
  lightHelper: LightHelperType;
  lightShadowCameraHelper: THREE.CameraHelper | null;
  createControlUI: () => void;
  reset: () => void;
  visible: () => void;
  invisible: () => void;
  update: () => void;
}

export interface LightShadowOptionType {
  mapSize: number;
  radius: number;
}

export interface LightShadowCameraOptionType {
  showHelper?: boolean;
  near: number;
  far: number;
}

export interface LightOptionType {
  showHelper: boolean;
  positionX: number;
  positionY: number;
  positionZ: number;
}

export interface LightsShadowManagerType {
  shadowService: LightShadowServiceType;
  changeShadowService: (light: LightType) => void;
  dispose: () => void;
  update: () => void;
}
