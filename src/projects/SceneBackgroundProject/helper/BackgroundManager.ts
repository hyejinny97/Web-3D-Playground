import * as THREE from "three";
import { HDRLoader } from "three/examples/jsm/Addons.js";
import type {
  BackgroundManagerType,
  BackgroundType,
} from "../SceneBackgroundProject.types";
import { BACKGROUND } from "../SceneBackgroundProject.constants";

class BackgroundManager implements BackgroundManagerType {
  private scene: THREE.Scene;
  private renderer: THREE.WebGLRenderer;
  private canvasEl: HTMLCanvasElement;
  private loadingManager: THREE.LoadingManager;
  private backgroundMap: Map<typeof BACKGROUND.color, THREE.Color> &
    Map<Omit<BackgroundType, typeof BACKGROUND.color>, THREE.Texture> =
    new Map();
  declare private _background: BackgroundType;
  private cubePMREMTarget: THREE.WebGLRenderTarget | null = null;
  private cubeEnvironment: THREE.Texture | null = null;

  constructor({
    scene,
    renderer,
    canvasEl,
    loadingManager,
  }: {
    scene: THREE.Scene;
    renderer: THREE.WebGLRenderer;
    canvasEl: HTMLCanvasElement;
    loadingManager: THREE.LoadingManager;
  }) {
    this.scene = scene;
    this.renderer = renderer;
    this.canvasEl = canvasEl;
    this.loadingManager = loadingManager;
  }

  get background() {
    return this._background;
  }

  async init() {
    await this.loadTextures();
    this.setupCubeEnvironment();
  }

  private async loadTextures() {
    const loader = new THREE.TextureLoader(this.loadingManager);
    const cubeLoader = new THREE.CubeTextureLoader(this.loadingManager).setPath(
      "textures/building-cube-maps/",
    );
    const hdrLoader = new HDRLoader(this.loadingManager);

    const [simpleTexture, cubeTexture, hdrTexture] = await Promise.all([
      loader.loadAsync("textures/autumn_forest.jpg"),
      cubeLoader.loadAsync([
        "posx.jpg",
        "negx.jpg",
        "posy.jpg",
        "negy.jpg",
        "posz.jpg",
        "negz.jpg",
      ]),
      hdrLoader.loadAsync("textures/valley.hdr"),
    ]);
    simpleTexture.colorSpace = THREE.SRGBColorSpace;
    cubeTexture.colorSpace = THREE.SRGBColorSpace;
    hdrTexture.mapping = THREE.EquirectangularReflectionMapping;

    this.backgroundMap.set(BACKGROUND.color, new THREE.Color("#049ef4"));
    this.backgroundMap.set(BACKGROUND.simpleMap, simpleTexture);
    this.backgroundMap.set(BACKGROUND.cubeMap, cubeTexture);
    this.backgroundMap.set(BACKGROUND.rectMap, hdrTexture);
  }

  private setupCubeEnvironment() {
    const cubeTexture = this.backgroundMap.get(BACKGROUND.cubeMap);
    if (!cubeTexture || !(cubeTexture instanceof THREE.CubeTexture)) return;

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    pmremGenerator.compileCubemapShader();

    this.cubePMREMTarget = pmremGenerator.fromCubemap(cubeTexture);
    this.cubeEnvironment = this.cubePMREMTarget.texture;

    pmremGenerator.dispose();
  }

  private reset() {
    this.scene.background = null;
    this.scene.environment = null;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.toneMappingExposure = 1;
  }

  setBackground(type: BackgroundType) {
    const bg = this.backgroundMap.get(type);
    if (!bg) return;

    this._background = type;
    this.reset();

    switch (type) {
      case BACKGROUND.color:
        this.scene.background = bg;
        break;
      case BACKGROUND.simpleMap:
        this.scene.background = bg;
        this.coverSimpleMap();
        break;
      case BACKGROUND.cubeMap:
        this.scene.background = bg;
        this.scene.environment = this.cubeEnvironment || bg;
        break;
      case BACKGROUND.rectMap:
        this.scene.background = bg;
        this.scene.environment = bg;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.5;
        break;
    }
  }

  coverSimpleMap() {
    const simpleMap = this.backgroundMap.get(BACKGROUND.simpleMap);
    if (!(simpleMap && simpleMap.image instanceof HTMLImageElement)) return;

    const canvasAspect = this.canvasEl.clientWidth / this.canvasEl.clientHeight;
    const imageAspect = simpleMap.image
      ? simpleMap.image.width / simpleMap.image.height
      : 1;
    const aspect = imageAspect / canvasAspect;

    simpleMap.offset.x = aspect > 1 ? (1 - 1 / aspect) / 2 : 0;
    simpleMap.repeat.x = aspect > 1 ? 1 / aspect : 1;

    simpleMap.offset.y = aspect > 1 ? 0 : (1 - aspect) / 2;
    simpleMap.repeat.y = aspect > 1 ? 1 : aspect;
  }

  dispose() {
    this.cubePMREMTarget?.dispose();
  }
}

export default BackgroundManager;
