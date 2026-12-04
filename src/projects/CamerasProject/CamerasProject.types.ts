import * as THREE from "three";
import type { PROJECTION } from "./CamerasProject.constants";
import type { OrbitControls } from "three/examples/jsm/Addons.js";

export type ProjectionType = (typeof PROJECTION)[keyof typeof PROJECTION];

export interface ModelType {
  root: THREE.Group;
}

interface CameraServiceType {
  camera: THREE.Camera;
  cameraHelper: THREE.CameraHelper;
  orbitControls?: OrbitControls;
  createControlUI: () => void;
  reset: () => void;
}

export interface PerspectiveCameraServiceType extends CameraServiceType {
  camera: THREE.PerspectiveCamera;
}

export interface OrthographicCameraServiceType extends CameraServiceType {
  camera: THREE.OrthographicCamera;
}
