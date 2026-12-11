import * as THREE from "three";
import type { LIGHTS } from "./LightsProject.constants";

export type LightType = (typeof LIGHTS)[keyof typeof LIGHTS];

export interface ModelType {
  root: THREE.Object3D;
}

export interface AmbientLightServiceType {
  light: THREE.AmbientLight;
  createControlUI: () => void;
  reset: () => void;
  visible: () => void;
  invisible: () => void;
}
