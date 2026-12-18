import * as THREE from "three";
import type { TEXTURE_OPTIONS } from "./BeamProjectorProject.constants";

export type TextureType = (typeof TEXTURE_OPTIONS)[number]["value"];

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
  init: () => void;
  createControlUI: () => void;
  reset: () => void;
  update: () => void;
}

export interface LightOptionType {
  map: TextureType;
  distance: number;
  angle: number;
  penumbra: number;
  positionX: number;
  positionY: number;
  positionZ: number;
  showHelper: boolean;
}
