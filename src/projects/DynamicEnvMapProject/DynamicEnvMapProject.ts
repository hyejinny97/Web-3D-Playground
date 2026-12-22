import * as THREE from "three";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import CameraZoomHelper from "@/helpers/CameraZoomHelper";
import type { ConstructorProps } from "@/types/project";
import type { LoadManagerType } from "./DynamicEnvMapProject.types";
import { HDRLoader } from "three/examples/jsm/Addons.js";
import { BALL_POSITION_X } from "./DynamicEnvMapProject.constants";
import MirrorBall from "./helper/MirrorBall";

type DynamicEnvMapProjectProps = ConstructorProps & {
  loadManager: LoadManagerType;
};

@RenderLoop()
class DynamicEnvMapProject extends BaseProject {
  private loadManager: LoadManagerType;
  private stopRender = false;
  declare private greenBall: MirrorBall;
  declare private goldBall: MirrorBall;
  private then: number = 0;

  constructor({ canvasEl, loadManager }: DynamicEnvMapProjectProps) {
    super({ canvasEl });
    this.loadManager = loadManager;
    this.setupScene().then(this.setupModel.bind(this));
  }

  init() {
    this.setupRenderer();
    this.setupCamera();
    this.setupLight();
    this.setupControls();
    this.setupResizeObserver();
  }

  async setupScene() {
    super.setupScene();
    if (!this.scene || !this.renderer) return;

    const loadingManager = this.generateLoadingManager();
    const hdrLoader = new HDRLoader(loadingManager);
    const texture = await hdrLoader.loadAsync("textures/valley.hdr");
    texture.mapping = THREE.EquirectangularReflectionMapping;
    if (this.stopRender) return;

    this.scene.background = texture;
    this.scene.environment = texture;

    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
  }

  setupModel() {
    this.greenBall = new MirrorBall({ color: "#03fc6b" });
    this.greenBall.model.position.set(-BALL_POSITION_X, 0, 0);
    this.scene?.add(this.greenBall.model);
    this.scene?.add(this.greenBall.cubeCamera);

    this.goldBall = new MirrorBall({ color: "#ffea00" });
    this.goldBall.model.position.set(BALL_POSITION_X, 0, 0);
    this.scene?.add(this.goldBall.model);
    this.scene?.add(this.goldBall.cubeCamera);

    const zoomHelper = new CameraZoomHelper(this.camera!);
    zoomHelper.fit({ obj: this.scene! });
  }

  generateLoadingManager(): THREE.LoadingManager {
    const { onStart, onProgress, onLoad } = this.loadManager;
    const manager = new THREE.LoadingManager(
      onLoad,
      (_: string, loaded: number, total: number) =>
        onProgress((loaded / total) * 100),
    );
    manager.onStart = onStart;
    return manager;
  }

  moveGoldBall(time: number) {
    if (!this.goldBall) return;
    time *= 0.001; // 단위: s

    this.goldBall.model.position.x =
      (1 + Math.sin(time)) * BALL_POSITION_X * 0.5;
  }

  update(time: number) {
    this.moveGoldBall(time);

    const delta = time - this.then; // 단위: ms
    if (delta > 100) {
      this.greenBall?.update(this.renderer!, this.scene!);
      this.goldBall?.update(this.renderer!, this.scene!);
      this.then = time;
    }
  }

  dispose() {
    super.dispose();
    this.stopRender = true;
  }
}

export default DynamicEnvMapProject;
