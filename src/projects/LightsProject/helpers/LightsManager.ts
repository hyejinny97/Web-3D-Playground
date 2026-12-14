import * as THREE from "three";
import type {
  LightServiceType,
  LightsManagerType,
  LightType,
} from "../LightsProject.types";
import type { ControlUIType } from "@/types/project";
import AmbientLightService from "./AmbientLightService";
import HemisphereLightService from "./HemisphereLightService";

class LightsManager implements LightsManagerType {
  private scene: THREE.Scene;
  private lightServiceMap: Map<LightType, LightServiceType> = new Map();
  private _lightService: LightServiceType;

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

    const ambientService = new AmbientLightService({ controlUI });
    const hemisphereService = new HemisphereLightService({ controlUI });

    this.lightServiceMap.set(ambientService.name, ambientService);
    this.lightServiceMap.set(hemisphereService.name, hemisphereService);

    const initLightService = this.lightServiceMap.get(initLight);
    if (!initLightService) {
      throw new Error(`initLight 값이 올바르지 않습니다.`);
    }
    this._lightService = initLightService;
    this.activateServiceOnly(initLight);

    [...this.lightServiceMap].forEach(([, service]) => {
      this.scene.add(service.light);
      if (service.lightHelper) this.scene.add(service.lightHelper);
    });
  }

  get lightService() {
    return this._lightService;
  }

  private activateServiceOnly(light: LightType) {
    [...this.lightServiceMap].forEach(([, service]) => {
      if (service.name === light) {
        service.visible();
        service.createControlUI();
      } else {
        service.invisible();
        service.reset();
      }
    });
  }

  changeLightService(light: LightType) {
    if (this._lightService.name !== light) {
      const newLightService = this.lightServiceMap.get(light);
      if (newLightService) {
        this.activateServiceOnly(light);
        this._lightService = newLightService;
      }
    }
  }

  update() {
    [...this.lightServiceMap].forEach(([, service]) => {
      service.update?.();
    });
  }

  dispose() {
    [...this.lightServiceMap].forEach(([, service]) => {
      this.scene.remove(service.light);
      if (service.lightHelper) service.lightHelper.dispose();
    });
  }
}

export default LightsManager;
