import * as THREE from "three";
import type { BACKGROUND } from "./SceneBackgroundProject.constants";

export type BackgroundType = (typeof BACKGROUND)[keyof typeof BACKGROUND];

export interface LoadManagerType {
  onStart: () => void;
  onProgress: (percent: number) => void;
  onLoad: () => void;
}

export interface ModelType {
  root: THREE.Object3D;
}

export interface BackgroundManagerType {
  background: BackgroundType;
  init: () => void;
  setBackground: (type: BackgroundType) => void;
}
