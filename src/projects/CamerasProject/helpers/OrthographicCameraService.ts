import * as THREE from "three";
import type { OrthographicCameraServiceType } from "../CamerasProject.types";
import type { ControlUIType } from "@/types/project";
import { ORTHOGRAPHIC_FRUSTUM_HEIGHT } from "../CamerasProject.constants";
import type { OrbitControls } from "three/examples/jsm/Addons.js";

const CONTROL_UI_GROUP_NAME = "OrthographicCamera" as const;

const DEFAULT_OPTIONS = {
  near: 3,
  far: 20,
  zoom: 1,
} as const;

type OptionType = keyof typeof DEFAULT_OPTIONS;

class OrthographicCameraService implements OrthographicCameraServiceType {
  private controlUI: ControlUIType;
  camera: THREE.OrthographicCamera;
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
    this.camera = new THREE.OrthographicCamera(
      (ORTHOGRAPHIC_FRUSTUM_HEIGHT * aspect) / -2, // left
      (ORTHOGRAPHIC_FRUSTUM_HEIGHT * aspect) / 2, // right
      ORTHOGRAPHIC_FRUSTUM_HEIGHT / 2, // top
      ORTHOGRAPHIC_FRUSTUM_HEIGHT / -2, // bottom
      DEFAULT_OPTIONS.near,
      DEFAULT_OPTIONS.far,
    );
    this.camera.zoom = DEFAULT_OPTIONS.zoom;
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
        update: (value) => this.updateCamera({ option: "near", value }),
      },
      {
        type: "range",
        label: "far",
        min: 10,
        max: 100,
        step: 1,
        initValue: DEFAULT_OPTIONS.far,
        update: (value) => this.updateCamera({ option: "far", value }),
      },
      {
        type: "range",
        label: "zoom",
        min: 0.1,
        max: 3,
        step: 0.1,
        initValue: DEFAULT_OPTIONS.zoom,
        update: (value) => this.updateCamera({ option: "zoom", value }),
        listen: () => this.camera.zoom,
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

export default OrthographicCameraService;
