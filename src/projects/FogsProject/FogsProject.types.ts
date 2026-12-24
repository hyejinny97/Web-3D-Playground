import * as THREE from "three";

export interface ModelType {
  root: THREE.Object3D;
  update: (time: number) => void; // 단위: ms
  createControlUI: () => void;
  reset: () => void;
}

export interface ModelOptionType {
  fog: boolean;
}

export interface Fog1ServiceType {
  fog: THREE.Fog;
  createControlUI: () => void;
  reset: () => void;
}

export interface Fog1OptionType {
  color: THREE.Color;
  near: number;
  far: number;
}
