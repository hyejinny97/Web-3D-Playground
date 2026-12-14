import * as THREE from "three";
import type { LIGHTS } from "./LightsProject.constants";

export type LightType = (typeof LIGHTS)[keyof typeof LIGHTS];

export interface ModelType {
  root: THREE.Object3D;
}

export interface LightServiceType {
  name: LightType;
  light: THREE.Light;
  lightHelper?: THREE.Object3D & { dispose: () => void };
  createControlUI: () => void;
  reset: () => void;
  visible: () => void;
  invisible: () => void;
  update?: () => void;
}

export interface AmbientLightServiceType extends LightServiceType {
  light: THREE.AmbientLight;
}

export interface HemisphereLightServiceType extends LightServiceType {
  light: THREE.HemisphereLight;
  lightHelper: THREE.HemisphereLightHelper;
}

export interface DirectionalLightServiceType extends LightServiceType {
  light: THREE.DirectionalLight;
  lightHelper: THREE.DirectionalLightHelper;
}

export interface LightsManagerType {
  lightService: LightServiceType;
  changeLightService: (light: LightType) => void;
  dispose: () => void;
  update: () => void;
}

export interface MatrixPropertyType {
  positionX?: number;
  positionY?: number;
  positionZ?: number;
  targetX?: number;
  targetY?: number;
  targetZ?: number;
}
