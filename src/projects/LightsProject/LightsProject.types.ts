import * as THREE from "three";
import type { LIGHTS } from "./LightsProject.constants";

export type LightType = (typeof LIGHTS)[keyof typeof LIGHTS];

export interface ModelType {
  root: THREE.Object3D;
}

export interface LightServiceType {
  name: LightType;
  light: THREE.Light;
  createControlUI: () => void;
  reset: () => void;
  visible: () => void;
  invisible: () => void;
}

export interface AmbientLightServiceType extends LightServiceType {
  light: THREE.AmbientLight;
}

export interface LightsManagerType {
  lightService: LightServiceType;
  changeLightService: (light: LightType) => void;
  dispose: () => void;
}
