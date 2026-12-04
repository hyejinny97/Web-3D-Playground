import * as THREE from "three";
import type { PerspectiveCameraServiceType } from "../CamerasProject.types";
import type { ControlUIType } from "@/types/project";
import type { OrbitControls } from "three/examples/jsm/Addons.js";

const CONTROL_UI_GROUP_NAME = "PerspectiveCamera" as const;

const DEFAULT_OPTIONS = {
  near: 3,
  far: 20,
  fov: 47,
} as const;

type OptionType = keyof typeof DEFAULT_OPTIONS;

class PerspectiveCameraService implements PerspectiveCameraServiceType {
  private controlUI: ControlUIType;
  camera: THREE.PerspectiveCamera;
  cameraHelper: THREE.CameraHelper;
  orbitControls?: OrbitControls;

  constructor({
    aspect,
    controlUI,
  }: {
    aspect: number;
    controlUI: ControlUIType;
  }) {
    this.controlUI = controlUI;
    this.camera = new THREE.PerspectiveCamera(
      DEFAULT_OPTIONS.fov,
      aspect,
      DEFAULT_OPTIONS.near,
      DEFAULT_OPTIONS.far,
    );
    this.cameraHelper = new THREE.CameraHelper(this.camera);
  }

  private updateCamera({
    option,
    value,
  }: {
    option: OptionType;
    value: number;
  }) {
    this.camera[option] = value;
    this.camera.updateProjectionMatrix();
  }

  createControlUI() {
    this.controlUI.add(CONTROL_UI_GROUP_NAME, [
      {
        type: "range",
        label: "near",
        min: 0.1,
        max: 10,
        step: 0.1,
        initValue: DEFAULT_OPTIONS.near,
        onChange: (value) => this.updateCamera({ option: "near", value }),
      },
      {
        type: "range",
        label: "far",
        min: 10,
        max: 100,
        step: 1,
        initValue: DEFAULT_OPTIONS.far,
        onChange: (value) => this.updateCamera({ option: "far", value }),
      },
      {
        type: "range",
        label: "fov",
        min: 10,
        max: 80,
        step: 1,
        initValue: DEFAULT_OPTIONS.fov,
        onChange: (value) => this.updateCamera({ option: "fov", value }),
      },
    ]);
  }

  reset() {
    Object.keys(DEFAULT_OPTIONS).forEach((key) => {
      const option = key as OptionType;
      this.updateCamera({ option, value: DEFAULT_OPTIONS[option] });
    });
    this.controlUI.removeGroup(CONTROL_UI_GROUP_NAME);
  }
}

export default PerspectiveCameraService;
