import * as THREE from "three";
import type { ControlUIType } from "@/types/project";
import { FOGS } from "../FogsProject.constants";
import type {
  Fog1ServiceType,
  Fog2ServiceType,
  FogManagerType,
  FogServiceMapSchema,
  FogType,
  TypedMap,
} from "../FogsProject.types";
import Fog1Service from "./Fog1Service";
import Fog2Service from "./Fog2Service";

class FogManager implements FogManagerType {
  private scene: THREE.Scene;
  private fogServiceMap: TypedMap<FogServiceMapSchema> = new Map();
  private _fogService: Fog1ServiceType | Fog2ServiceType | null = null;

  constructor({
    scene,
    controlUI,
  }: {
    scene: THREE.Scene;
    controlUI: ControlUIType;
  }) {
    this.scene = scene;
    const fog1Service = new Fog1Service({ controlUI });
    const fog2Service = new Fog2Service({ controlUI });

    this.fogServiceMap.set(FOGS.fog1, fog1Service);
    this.fogServiceMap.set(FOGS.fog2, fog2Service);
  }

  get fogService() {
    return this._fogService;
  }

  setFogToScene(fog: FogType) {
    const newFogService = this.fogServiceMap.get(fog);
    if (!newFogService) return;

    this._fogService?.reset();
    newFogService.createControlUI();

    this.scene.fog = newFogService.fog;
    this.scene.background = newFogService.fog.color;
    this._fogService = newFogService;
  }

  update() {
    if (this._fogService) {
      this.scene.background = this._fogService.fog.color;
    }
  }
}

export default FogManager;
