import * as THREE from "three";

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
