import * as THREE from "three";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helpers/Model";
import PerspectiveCameraService from "./helpers/PerspectiveCameraService";
import type { ConstructorProps } from "@/types/project";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import type { ProjectionType } from "./CamerasProject.types";
import { PROJECTION } from "./CamerasProject.constants";

type CamerasProjectType = Required<ConstructorProps> & {
  view1El: HTMLDivElement;
  view2El: HTMLDivElement;
};

@RenderLoop()
class CamerasProject extends BaseProject {
  private view1El: HTMLDivElement;
  private view2El: HTMLDivElement;
  declare private sceneCameraService: PerspectiveCameraService;
  declare private observerCamera: THREE.PerspectiveCamera;
  declare private cameraControls: OrbitControls[];
  private projection: ProjectionType = PROJECTION[0];

  constructor({ canvasEl, controlUI, view1El, view2El }: CamerasProjectType) {
    super({ canvasEl, controlUI });
    this.view1El = view1El;
    this.view2El = view2El;
    this.cameraControls = [];
    this.setupControls();
  }

  init() {
    this.setupRenderer();
    this.setupScene();
    this.setupCamera();
    this.setupLight();
    this.setupModel();
    this.setupResizeObserver();
  }

  setupCamera() {
    if (!this.controlUI || !this.scene) return;

    const aspect = this.canvasEl.clientWidth / this.canvasEl.clientHeight;
    this.sceneCameraService = new PerspectiveCameraService({
      aspect,
      controlUI: this.controlUI,
    });
    this.observerCamera = new THREE.PerspectiveCamera(47, aspect, 1, 1000);

    this.sceneCameraService.camera.position.set(0, 3, 10);
    this.sceneCameraService.camera.lookAt(0, 2, 0);
    this.observerCamera.position.set(20, 3, 20);

    this.sceneCameraService.createControlUI();
    this.scene.add(this.sceneCameraService.cameraHelper!);
  }

  setupControls() {
    const sceneCameraControl = new OrbitControls(
      this.sceneCameraService.camera,
      this.view1El,
    );
    const observerCameraControl = new OrbitControls(
      this.observerCamera,
      this.view2El,
    );

    sceneCameraControl.target.set(0, 2, 0);
    sceneCameraControl.update();
    this.cameraControls.push(sceneCameraControl, observerCameraControl);
  }

  setupModel() {
    const model = new Model();
    this.scene?.add(model.root);
  }

  changeProjection(projection: ProjectionType) {
    this.projection = projection;
  }

  setScissorForViewEl(viewEl: HTMLDivElement): number {
    const canvasElRect = this.canvasEl.getBoundingClientRect();
    const viewElRect = viewEl.getBoundingClientRect();

    const right =
      Math.min(viewElRect.right, canvasElRect.right) - canvasElRect.left;
    const left = Math.max(0, viewElRect.left - canvasElRect.left);
    const bottom =
      Math.min(viewElRect.bottom, canvasElRect.bottom) - canvasElRect.top;
    const top = Math.max(0, viewElRect.top - canvasElRect.top);

    const width = Math.min(canvasElRect.width, right - left);
    const height = Math.min(canvasElRect.height, bottom - top);
    const aspect = width / height;

    const positiveYUpBottom = canvasElRect.height - bottom;
    this.renderer?.setScissor(left, positiveYUpBottom, width, height);
    this.renderer?.setViewport(left, positiveYUpBottom, width, height);

    return aspect;
  }

  draw() {
    if (!this.renderer) return;
    this.renderer.setScissorTest(true);

    // Render View 1
    const view1Aspect = this.setScissorForViewEl(this.view1El);
    this.sceneCameraService.camera.aspect = view1Aspect;
    this.sceneCameraService.camera.updateProjectionMatrix();

    if (this.sceneCameraService.cameraHelper) {
      this.sceneCameraService.cameraHelper.update();
      this.sceneCameraService.cameraHelper.visible = false;
    }

    this.renderer.render(this.scene!, this.sceneCameraService.camera);

    // Render View 2
    const view2Aspect = this.setScissorForViewEl(this.view2El);
    this.observerCamera.aspect = view2Aspect;
    this.observerCamera.updateProjectionMatrix();

    if (this.sceneCameraService.cameraHelper) {
      this.sceneCameraService.cameraHelper.visible = true;
    }

    this.renderer.render(this.scene!, this.observerCamera);
  }

  dispose() {
    super.dispose();
    this.cameraControls.forEach((control) => control.dispose());
    this.controlUI?.clearAll();
  }
}

export default CamerasProject;
