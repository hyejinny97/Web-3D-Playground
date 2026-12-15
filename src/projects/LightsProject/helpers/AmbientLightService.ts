import * as THREE from "three";
import LightService from "./LightService";
import { LIGHTS } from "../LightsProject.constants";
import type { ControlUIType } from "@/types/project";

const DEFAULT_LIGHT_OPTIONS = {
  color: new THREE.Color("#ffffff"),
  intensity: 1,
} as const;

class AmbientLightService extends LightService<THREE.AmbientLight> {
  protected _name = LIGHTS.ambient;
  protected lightGroupName = LIGHTS.ambient;

  protected _light = new THREE.AmbientLight();

  protected defaultLightOptions = DEFAULT_LIGHT_OPTIONS;

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    super({ controlUI });
    this.initLight();
  }
}

export default AmbientLightService;
