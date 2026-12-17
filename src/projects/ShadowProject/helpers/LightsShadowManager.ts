import type { ControlUIType } from "@/types/project";
import * as THREE from "three";
import type {
  LightShadowServiceType,
  LightsShadowManagerType,
  LightType,
} from "../ShadowProject.types";
import DirectionalLightShadowService from "./DirectionalLightShadowService";
import PointLightShadowService from "./PointLightShadowService";
import SpotLightShadowService from "./SpotLightShadowService";

class LightsShadowManager implements LightsShadowManagerType {
  private scene: THREE.Scene;
  private shadowServiceMap: Map<LightType, LightShadowServiceType> = new Map();
  private _shadowService: LightShadowServiceType;

  constructor({
    scene,
    controlUI,
    initLight,
  }: {
    scene: THREE.Scene;
    controlUI: ControlUIType;
    initLight: LightType;
  }) {
    this.scene = scene;

    const directionalService = new DirectionalLightShadowService({ controlUI });
    const pointService = new PointLightShadowService({ controlUI });
    const spotService = new SpotLightShadowService({ controlUI });

    this.shadowServiceMap.set(directionalService.name, directionalService);
    this.shadowServiceMap.set(pointService.name, pointService);
    this.shadowServiceMap.set(spotService.name, spotService);

    const initService = this.shadowServiceMap.get(initLight);
    if (!initService) {
      throw new Error(`initLight 값이 올바르지 않습니다.`);
    }
    this._shadowService = initService;
    this.activateServiceOnly(initLight);

    [...this.shadowServiceMap].forEach(([, service]) => {
      this.scene.add(service.light);
      this.scene.add(service.lightHelper);
      if (service.lightShadowCameraHelper) {
        this.scene.add(service.lightShadowCameraHelper);
      }
    });
  }

  get shadowService() {
    return this._shadowService;
  }

  private activateServiceOnly(light: LightType) {
    [...this.shadowServiceMap].forEach(([, service]) => {
      if (service.name === light) {
        service.visible();
        service.createControlUI();
      } else {
        service.invisible();
      }
    });
  }

  changeShadowService(light: LightType) {
    if (this._shadowService.name !== light) {
      const newLightService = this.shadowServiceMap.get(light);
      if (newLightService) {
        this._shadowService.reset();
        this.activateServiceOnly(light);
        this._shadowService = newLightService;
      }
    }
  }

  update() {
    this._shadowService.update();
  }

  dispose() {
    [...this.shadowServiceMap].forEach(([, service]) => {
      service.lightHelper.dispose();
      this.scene.remove(service.light);
      this.scene.remove(service.lightHelper);
      if (service.lightShadowCameraHelper) {
        service.lightShadowCameraHelper.dispose();
        this.scene.remove(service.lightShadowCameraHelper);
      }
    });
  }
}

export default LightsShadowManager;
