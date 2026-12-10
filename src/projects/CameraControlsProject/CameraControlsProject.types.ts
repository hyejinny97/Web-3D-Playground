import * as THREE from "three";
import type { Controls } from "three";
import type { OrbitControls } from "three/examples/jsm/Addons.js";
import type { CONTROLS } from "./CameraControlsProject.constants";

export type ControlType = (typeof CONTROLS)[keyof typeof CONTROLS];

export interface LoadManagerType {
  onStart: () => void;
  onProgress: (percent: number) => void;
  onLoad: () => void;
}

export interface ControlsServiceType {
  control: Controls;
  createControlUI: () => void;
  reset: () => void;
  enable: () => void;
  disable: () => void;
  update: () => void;
}

export interface OrbitControlsServiceType extends ControlsServiceType {
  control: OrbitControls;
}

export interface WorldMapSphereType {
  model: THREE.Mesh | null;
  init: () => void;
}
