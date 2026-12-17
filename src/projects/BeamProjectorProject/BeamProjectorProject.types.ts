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
