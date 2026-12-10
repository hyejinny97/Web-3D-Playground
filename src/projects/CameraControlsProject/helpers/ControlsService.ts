import * as THREE from "three";
import type { ControlUIType } from "@/types/project";
import type {
  ControlsHelperType,
  ControlsServiceType,
  ControlType,
} from "../CameraControlsProject.types";
import OrbitControlsHelper from "./OrbitControlsHelper";
import TrackballControlsHelper from "./TrackballControlsHelper";

class ControlsService implements ControlsServiceType {
  private controlHelperMap: Map<ControlType, ControlsHelperType> = new Map();
  private _controlHelper: ControlsHelperType;

  constructor({
    camera,
    domElement,
    controlUI,
    initControl,
  }: {
    camera: THREE.Camera;
    domElement: HTMLElement;
    controlUI: ControlUIType;
    initControl: ControlType;
  }) {
    const orbitHelper = new OrbitControlsHelper({
      camera,
      domElement,
      controlUI,
    });
    const trackballHelper = new TrackballControlsHelper({
      camera,
      domElement,
      controlUI,
    });

    this.controlHelperMap.set(orbitHelper.name, orbitHelper);
    this.controlHelperMap.set(trackballHelper.name, trackballHelper);

    const initControlHelper = this.controlHelperMap.get(initControl);
    if (!initControlHelper) {
      throw new Error(`initControl 값이 올바르지 않습니다.`);
    }
    this._controlHelper = initControlHelper;
    this.activateHelperOnly(initControl);
  }

  get controlHelper() {
    return this._controlHelper;
  }

  private activateHelperOnly(control: ControlType) {
    [...this.controlHelperMap].forEach(([, helper]) => {
      if (helper.name === control) {
        helper.enable();
        helper.createControlUI();
      } else {
        helper.disable();
        helper.reset();
      }
    });
  }

  changeControlHelper(control: ControlType) {
    if (this._controlHelper.name !== control) {
      const newControlHelper = this.controlHelperMap.get(control);
      if (newControlHelper) {
        this.activateHelperOnly(control);
        this._controlHelper = newControlHelper;
      }
    }
  }

  update() {
    this._controlHelper.update();
  }

  dispose() {
    [...this.controlHelperMap].forEach(([, controlHelper]) => {
      controlHelper.reset();
      controlHelper.control.dispose();
    });
  }
}

export default ControlsService;
