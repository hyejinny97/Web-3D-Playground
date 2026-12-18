import * as THREE from "three";

export interface LoadManagerType {
  onStart: () => void;
  onProgress: (percent: number) => void;
  onLoad: () => void;
}

export interface ModelType {
  root: THREE.Object3D;
  init: () => void;
}

export interface SpotLightServiceType {
  light: THREE.SpotLight;
  lightHelper: THREE.SpotLightHelper;
  createControlUI: () => void;
  reset: () => void;
  update: () => void;
}

export interface LightOptionType {
  distance: number;
  angle: number;
  penumbra: number;
  positionX: number;
  positionY: number;
  positionZ: number;
  showHelper: boolean;
}
