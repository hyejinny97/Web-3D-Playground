import * as THREE from "three";
import type { Controls } from "three";
import type {
  MapControls,
  OrbitControls,
  TrackballControls,
} from "three/examples/jsm/Addons.js";
import type {
  CONTROLS,
  WORLD_MAP_SHAPE,
} from "./CameraControlsProject.constants";

export type ControlType = (typeof CONTROLS)[keyof typeof CONTROLS];

export type WorldMapShapeType =
  (typeof WORLD_MAP_SHAPE)[keyof typeof WORLD_MAP_SHAPE];

export interface LoadManagerType {
  onStart: () => void;
  onProgress: (percent: number) => void;
  onLoad: () => void;
}

export interface ControlsHelperType {
  name: ControlType;
  control: Controls;
  createControlUI: () => void;
  reset: () => void;
  enable: () => void;
  disable: () => void;
  update: () => void;
}

export interface OrbitControlsHelperType extends ControlsHelperType {
  control: OrbitControls;
}

export interface TrackballControlsHelperType extends ControlsHelperType {
  control: TrackballControls;
}

export interface MapControlsHelperType extends ControlsHelperType {
  control: MapControls;
}

export interface ControlsServiceType {
  controlHelper: ControlsHelperType;
  changeControlHelper: (control: ControlType) => void;
  update: () => void;
  dispose: () => void;
}

export interface WorldMapServiceType {
  model: THREE.Object3D;
  init: () => void;
  changeModel: (shape: WorldMapShapeType) => void;
}
