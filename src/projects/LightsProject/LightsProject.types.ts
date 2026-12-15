import * as THREE from "three";
import type { LIGHTS } from "./LightsProject.constants";

export type MakeRequired<T, K extends keyof T> = Partial<Omit<T, K>> &
  Required<Pick<T, K>>;

export type LightType = (typeof LIGHTS)[keyof typeof LIGHTS];

export type LightHelperType = THREE.Object3D & {
  dispose: () => void;
  update?: () => void;
};

export interface ModelType {
  root: THREE.Object3D;
}

export interface LightServiceType {
  name: LightType;
  light: THREE.Light & { target?: THREE.Object3D };
  lightHelper?: LightHelperType;
  createControlUI: () => void;
  reset: () => void;
  visible: () => void;
  invisible: () => void;
  update?: () => void;
}

export interface LightsManagerType {
  lightService: LightServiceType;
  changeLightService: (light: LightType) => void;
  dispose: () => void;
  update: () => void;
}

export interface MatrixPropertyType {
  positionX: number;
  positionY: number;
  positionZ: number;
  rotationX: number; // 단위: radian
  rotationY: number; // 단위: radian
  rotationZ: number; // 단위: radian
  targetX: number;
  targetY: number;
  targetZ: number;
}
