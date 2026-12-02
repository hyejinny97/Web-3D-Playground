import * as THREE from "three";

export interface ModelType {
  root: THREE.Group;
}

export interface PerspectiveCameraServiceType {
  camera: THREE.Camera;
  cameraHelper: THREE.CameraHelper;
  createControlUI: () => void;
  reset: () => void;
}
