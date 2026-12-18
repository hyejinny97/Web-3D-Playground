import * as THREE from "three";
import type {
  LightOptionType,
  SpotLightServiceType,
  TextureType,
} from "../BeamProjectorProject.types";
import type { ControlUIType } from "@/types/project";
import { PLANE_SIZE, TEXTURE_OPTIONS } from "../BeamProjectorProject.constants";

const DEFAULT_LIGHT_OPTIONS = {
  map: TEXTURE_OPTIONS[0].value,
  distance: 0,
  angle: Math.PI / 4,
  penumbra: 0,
  positionX: 0,
  positionY: 6,
  positionZ: 0,
  showHelper: false,
} as const;

const GROUP_NAME = "SpotLight" as const;

class SpotLightService implements SpotLightServiceType {
  private videoEl: HTMLVideoElement;
  private loadingManager: THREE.LoadingManager;
  private controlUI: ControlUIType;
  private _light = new THREE.SpotLight(undefined, 100);
  private _lightHelper = new THREE.SpotLightHelper(this._light);
  private textureMap: Map<TextureType, THREE.Texture> = new Map();

  constructor({
    videoEl,
    loadingManager,
    controlUI,
  }: {
    videoEl: HTMLVideoElement;
    loadingManager: THREE.LoadingManager;
    controlUI: ControlUIType;
  }) {
    this.videoEl = videoEl;
    this.loadingManager = loadingManager;
    this.controlUI = controlUI;
    this._light.castShadow = true;
  }

  get light(): Readonly<THREE.SpotLight> {
    return this._light;
  }

  get lightHelper(): Readonly<THREE.SpotLightHelper> {
    return this._lightHelper;
  }

  async init() {
    await this.loadTextures();
    this.initLight();
  }

  private async loadTextures() {
    const loader = new THREE.TextureLoader(this.loadingManager);
    const imgTexture = await loader.loadAsync("/textures/galaxy.jpg");
    imgTexture.colorSpace = THREE.SRGBColorSpace;
    this.textureMap.set("galaxy", imgTexture);

    if (this.videoEl.paused) this.videoEl.play();
    const videoTexture = new THREE.VideoTexture(this.videoEl);
    videoTexture.colorSpace = THREE.SRGBColorSpace;
    this.textureMap.set("dreamy", videoTexture);
  }

  private initLight() {
    Object.keys(DEFAULT_LIGHT_OPTIONS).forEach((key) => {
      const name = key as keyof LightOptionType;
      this.updateLightProperty(name, DEFAULT_LIGHT_OPTIONS[name]);
    });
  }

  private updateLightProperty<K extends keyof LightOptionType>(
    name: K,
    value: LightOptionType[K],
  ) {
    switch (name) {
      case "map": {
        if (this.isTexture(value)) {
          const texture = this.textureMap.get(value);
          if (texture) this._light.map = texture;
        }
        break;
      }
      case "distance":
        if (this.isNumber(value)) this._light.distance = value;
        break;
      case "angle":
        if (this.isNumber(value)) this._light.angle = value;
        break;
      case "penumbra":
        if (this.isNumber(value)) this._light.penumbra = value;
        break;
      case "positionX":
        if (this.isNumber(value)) this._light.position.x = value;
        break;
      case "positionY":
        if (this.isNumber(value)) this._light.position.y = value;
        break;
      case "positionZ":
        if (this.isNumber(value)) this._light.position.z = value;
        break;
      case "showHelper":
        if (this.isBoolean(value)) this._lightHelper.visible = value;
        break;
    }
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "select",
        label: "map",
        options: TEXTURE_OPTIONS as unknown as {
          label: string;
          value: string | number;
        }[],
        initValue: DEFAULT_LIGHT_OPTIONS.map,
        update: (value) =>
          this.updateLightProperty("map", value as TextureType),
      },
      {
        type: "range",
        label: "distance",
        min: 0,
        max: 10,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.distance,
        update: (value) => this.updateLightProperty("distance", value),
      },
      {
        type: "range",
        label: "angle",
        min: 0,
        max: THREE.MathUtils.radToDeg(Math.PI / 2),
        step: 1,
        initValue: THREE.MathUtils.radToDeg(DEFAULT_LIGHT_OPTIONS.angle),
        update: (value) =>
          this.updateLightProperty("angle", THREE.MathUtils.degToRad(value)),
      },
      {
        type: "range",
        label: "penumbra",
        min: 0,
        max: 1,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.penumbra,
        update: (value) => this.updateLightProperty("penumbra", value),
      },
      {
        type: "range",
        label: "positionX",
        min: -PLANE_SIZE.width / 2,
        max: PLANE_SIZE.width / 2,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.positionX,
        update: (value) => this.updateLightProperty("positionX", value),
      },
      {
        type: "range",
        label: "positionY",
        min: 0,
        max: 8,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.positionY,
        update: (value) => this.updateLightProperty("positionY", value),
      },
      {
        type: "range",
        label: "positionZ",
        min: -PLANE_SIZE.height / 2,
        max: PLANE_SIZE.height / 2,
        step: 0.1,
        initValue: DEFAULT_LIGHT_OPTIONS.positionZ,
        update: (value) => this.updateLightProperty("positionZ", value),
      },
      {
        type: "checkbox",
        label: "showHelper",
        initValue: DEFAULT_LIGHT_OPTIONS.showHelper,
        update: (value) => this.updateLightProperty("showHelper", value),
      },
    ]);
  }

  reset() {
    this.controlUI.removeGroup(GROUP_NAME);
    this.initLight();
  }

  update() {
    this._lightHelper.update();
  }

  private isBoolean(val: unknown): val is boolean {
    return typeof val === "boolean";
  }

  private isNumber(val: unknown): val is number {
    return typeof val === "number";
  }

  private isTexture(val: unknown): val is TextureType {
    return TEXTURE_OPTIONS.map((option) => option.value).some(
      (value) => value === val,
    );
  }
}

export default SpotLightService;
