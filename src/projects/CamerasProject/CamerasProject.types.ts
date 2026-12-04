import * as THREE from "three";
import type { PROJECTION } from "./CamerasProject.constants";

export type ProjectionType = (typeof PROJECTION)[number];

export interface ModelType {
  root: THREE.Group;
}

export interface PerspectiveCameraServiceType {
  camera: THREE.Camera;
  cameraHelper: THREE.CameraHelper;
  createControlUI: () => void;
  reset: () => void;
}
