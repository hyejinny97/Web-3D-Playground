import * as THREE from "three";
import type { MapControlsHelperType } from "../CameraControlsProject.types";
import { MapControls } from "three/examples/jsm/Addons.js";
import type { ControlUIType } from "@/types/project";
import { CONTROLS } from "../CameraControlsProject.constants";

const GROUP_NAME = CONTROLS.map;

const DEFAULT_OPTIONS = {
  minPolarAngle: 0,
  maxPolarAngle: Math.PI,
  minAzimuthAngle: -Math.PI,
  maxAzimuthAngle: Math.PI,
  minDistance: 0,
  maxDistance: 10,
  rotateSpeed: 1,
  zoomSpeed: 1,
  panSpeed: 1,
  enableDamping: false,
  dampingFactor: 0.05,
  enableRotate: true,
  enableZoom: true,
  enablePan: true,
  autoRotate: false,
  autoRotateSpeed: 2,
} as const;

class MapControlsHelper implements MapControlsHelperType {
  private _name = CONTROLS.map;
  private controlUI: ControlUIType;
  private needUpdate: boolean = false;
  private _control: MapControls;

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
    this._control = new MapControls(camera, domElement);
    this.initControl();

    camera.position.set(camera.position.x, 2, camera.position.z);
    this._control.update();
    this._control.saveState();
  }

  get control(): Readonly<MapControls> {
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

  private updateControl<K extends keyof MapControls>(
    name: K,
    value: MapControls[K],
  ) {
    this._control[name] = value;
    if (name === "enableDamping" || name === "autoRotate") {
      this.needUpdate = true;
    }
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "plain-text",
        label: "description",
        content:
          "OrbitControls를 확장한 클래스 (단, OrbitControls와 Orbit, Pan의 조작 방식이 반대)",
      },
      {
        type: "range",
        label: "minPolarAngle",
        min: 0,
        max: 180,
        step: 10,
        initValue: THREE.MathUtils.radToDeg(DEFAULT_OPTIONS.minPolarAngle),
        update: (value) =>
          this.updateControl("minPolarAngle", THREE.MathUtils.degToRad(value)),
      },
      {
        type: "range",
        label: "maxPolarAngle",
        min: 0,
        max: 180,
        step: 10,
        initValue: THREE.MathUtils.radToDeg(DEFAULT_OPTIONS.maxPolarAngle),
        update: (value) =>
          this.updateControl("maxPolarAngle", THREE.MathUtils.degToRad(value)),
      },
      {
        type: "range",
        label: "minAzimuthAngle",
        min: -360,
        max: 360,
        step: 10,
        initValue: THREE.MathUtils.radToDeg(DEFAULT_OPTIONS.minAzimuthAngle),
        update: (value) => {
          const valueInRad = THREE.MathUtils.degToRad(value);
          const isMinOverMax = this._control.maxAzimuthAngle - valueInRad < 0;
          const isDiffOver2PI =
            this._control.maxAzimuthAngle - valueInRad > 2 * Math.PI;

          if (isMinOverMax) {
            this.updateControl("maxAzimuthAngle", valueInRad);
          } else if (isDiffOver2PI) {
            this.updateControl(
              "maxAzimuthAngle",
              Math.min(2 * Math.PI, valueInRad + 2 * Math.PI),
            );
          }
          this.updateControl("minAzimuthAngle", valueInRad);
        },
        listen: () => THREE.MathUtils.radToDeg(this._control.minAzimuthAngle),
      },
      {
        type: "range",
        label: "maxAzimuthAngle",
        min: -360,
        max: 360,
        step: 10,
        initValue: THREE.MathUtils.radToDeg(DEFAULT_OPTIONS.maxAzimuthAngle),
        update: (value) => {
          const valueInRad = THREE.MathUtils.degToRad(value);
          const isMaxUnderMin = valueInRad - this._control.minAzimuthAngle < 0;
          const isDiffOver2PI =
            valueInRad - this._control.minAzimuthAngle > 2 * Math.PI;

          if (isMaxUnderMin) {
            this.updateControl("minAzimuthAngle", valueInRad);
          } else if (isDiffOver2PI) {
            this.updateControl(
              "minAzimuthAngle",
              Math.max(-2 * Math.PI, valueInRad - 2 * Math.PI),
            );
          }
          this.updateControl("maxAzimuthAngle", valueInRad);
        },
        listen: () => THREE.MathUtils.radToDeg(this._control.maxAzimuthAngle),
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
        min: 1,
        max: 2,
        step: 0.1,
        marks: true,
        initValue: DEFAULT_OPTIONS.rotateSpeed,
        update: (value) => this.updateControl("rotateSpeed", value),
      },
      {
        type: "range",
        label: "zoomSpeed",
        min: 1,
        max: 2,
        step: 0.1,
        marks: true,
        initValue: DEFAULT_OPTIONS.zoomSpeed,
        update: (value) => this.updateControl("zoomSpeed", value),
      },
      {
        type: "range",
        label: "panSpeed",
        min: 1,
        max: 2,
        step: 0.1,
        marks: true,
        initValue: DEFAULT_OPTIONS.panSpeed,
        update: (value) => this.updateControl("panSpeed", value),
      },
      {
        type: "checkbox",
        label: "enableDamping",
        initValue: DEFAULT_OPTIONS.enableDamping,
        update: (value) => this.updateControl("enableDamping", value),
      },
      {
        type: "range",
        label: "dampingFactor",
        min: 0.01,
        max: 1,
        step: 0.01,
        initValue: DEFAULT_OPTIONS.dampingFactor,
        update: (value) => this.updateControl("dampingFactor", value),
      },
      {
        type: "checkbox",
        label: "enableRotate",
        initValue: DEFAULT_OPTIONS.enableRotate,
        update: (value) => this.updateControl("enableRotate", value),
      },
      {
        type: "checkbox",
        label: "enableZoom",
        initValue: DEFAULT_OPTIONS.enableZoom,
        update: (value) => this.updateControl("enableZoom", value),
      },
      {
        type: "checkbox",
        label: "enablePan",
        initValue: DEFAULT_OPTIONS.enablePan,
        update: (value) => this.updateControl("enablePan", value),
      },
      {
        type: "checkbox",
        label: "autoRotate",
        initValue: DEFAULT_OPTIONS.autoRotate,
        update: (value) => this.updateControl("autoRotate", value),
      },
      {
        type: "range",
        label: "autoRotateSpeed",
        min: 1,
        max: 5,
        step: 1,
        marks: true,
        initValue: DEFAULT_OPTIONS.autoRotateSpeed,
        update: (value) => this.updateControl("autoRotateSpeed", value),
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
    if (this.needUpdate) {
      this._control.update();
    }
  }
}

export default MapControlsHelper;
