import * as THREE from "three";
import type { TrackballControlsHelperType } from "../CameraControlsProject.types";
import { TrackballControls } from "three/examples/jsm/Addons.js";
import type { ControlUIType } from "@/types/project";
import { CONTROLS } from "../CameraControlsProject.constants";

const GROUP_NAME = CONTROLS.trackball;

const DEFAULT_OPTIONS = {
  minDistance: 0,
  maxDistance: 10,
  rotateSpeed: 1,
  zoomSpeed: 1.2,
  panSpeed: 0.3,
  staticMoving: false,
  dynamicDampingFactor: 0.2,
  noRotate: false,
  noZoom: false,
  noPan: false,
} as const;

class TrackballControlsHelper implements TrackballControlsHelperType {
  private _name = CONTROLS.trackball;
  private controlUI: ControlUIType;
  private _control: TrackballControls;

  constructor({
    camera,
    domElement,
    controlUI,
  }: {
    camera: THREE.Camera;
    domElement: HTMLElement;
    controlUI: ControlUIType;
  }) {
    this.controlUI = controlUI;
    this._control = new TrackballControls(camera, domElement);
    this.initControl();
  }

  get control(): Readonly<TrackballControls> {
    return this._control;
  }

  get name() {
    return this._name;
  }

  private initControl() {
    Object.keys(DEFAULT_OPTIONS).forEach((key) => {
      const name = key as keyof typeof DEFAULT_OPTIONS;
      this.updateControl(name, DEFAULT_OPTIONS[name]);
    });
  }

  private updateControl<K extends keyof TrackballControls>(
    name: K,
    value: TrackballControls[K],
  ) {
    this._control[name] = value;
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "plain-text",
        label: "description",
        content:
          "target 주위를 360도 자유롭게 회전(Orbit)하고, 확대/축소(Zoom)하며, 평행 이동(Pan)할 수 있게 함",
      },
      {
        type: "range",
        label: "minDistance",
        min: 0,
        max: 5,
        step: 1,
        marks: true,
        initValue: DEFAULT_OPTIONS.minDistance,
        update: (value) => this.updateControl("minDistance", value),
      },
      {
        type: "range",
        label: "maxDistance",
        min: 5,
        max: 20,
        step: 1,
        marks: true,
        initValue: DEFAULT_OPTIONS.maxDistance,
        update: (value) => this.updateControl("maxDistance", value),
      },
      {
        type: "range",
        label: "rotateSpeed",
        min: 0.1,
        max: 2,
        step: 0.1,
        initValue: DEFAULT_OPTIONS.rotateSpeed,
        update: (value) => this.updateControl("rotateSpeed", value),
      },
      {
        type: "range",
        label: "zoomSpeed",
        min: 0.1,
        max: 2,
        step: 0.1,
        initValue: DEFAULT_OPTIONS.zoomSpeed,
        update: (value) => this.updateControl("zoomSpeed", value),
      },
      {
        type: "range",
        label: "panSpeed",
        min: 0.1,
        max: 2,
        step: 0.1,
        initValue: DEFAULT_OPTIONS.panSpeed,
        update: (value) => this.updateControl("panSpeed", value),
      },
      {
        type: "checkbox",
        label: "staticMoving",
        initValue: DEFAULT_OPTIONS.staticMoving,
        update: (value) => this.updateControl("staticMoving", value),
      },
      {
        type: "range",
        label: "dynamicDampingFactor",
        min: 0.01,
        max: 1,
        step: 0.01,
        initValue: DEFAULT_OPTIONS.dynamicDampingFactor,
        update: (value) => this.updateControl("dynamicDampingFactor", value),
      },
      {
        type: "checkbox",
        label: "noRotate",
        initValue: DEFAULT_OPTIONS.noRotate,
        update: (value) => this.updateControl("noRotate", value),
      },
      {
        type: "checkbox",
        label: "noZoom",
        initValue: DEFAULT_OPTIONS.noZoom,
        update: (value) => this.updateControl("noZoom", value),
      },
      {
        type: "checkbox",
        label: "noPan",
        initValue: DEFAULT_OPTIONS.noPan,
        update: (value) => this.updateControl("noPan", value),
      },
    ]);
  }

  reset() {
    this.controlUI.removeGroup(GROUP_NAME);
    this.initControl();
    this._control.reset();
  }

  enable() {
    this._control.enabled = true;
  }

  disable() {
    this._control.enabled = false;
  }

  update() {
    this._control.update();
  }
}

export default TrackballControlsHelper;
