import * as THREE from "three";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helpers/Model";
import PerspectiveCameraService from "./helpers/PerspectiveCameraService";
import type { ConstructorProps } from "@/types/project";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import type { ProjectionType } from "./CamerasProject.types";
import {
  ORTHOGRAPHIC_FRUSTUM_HEIGHT,
  PROJECTION,
} from "./CamerasProject.constants";
import OrthographicCameraService from "./helpers/OrthographicCameraService";

type CamerasProjectType = Required<ConstructorProps> & {
  view1El: HTMLDivElement;
  view2El: HTMLDivElement;
};

@RenderLoop()
class CamerasProject extends BaseProject {
  private view1El: HTMLDivElement;
  private view2El: HTMLDivElement;
  declare private projection: ProjectionType;
  declare private cameraServiceMap: {
    [PROJECTION.perspective]: PerspectiveCameraService;
    [PROJECTION.orthographic]: OrthographicCameraService;
  };
  declare private observerCamera: THREE.PerspectiveCamera;
  declare private cameraControls: OrbitControls[];

  constructor({ canvasEl, controlUI, view1El, view2El }: CamerasProjectType) {
    super({ canvasEl, controlUI });

    this.projection = PROJECTION.perspective;
    this.view1El = view1El;
    this.view2El = view2El;
    this.cameraControls = [];

    this.setupRenderer();
    this.setupScene();
    this.setupCamera();
    this.setupControls();
    this.setupLight();
    this.setupModel();
    this.setupResizeObserver();
  }

  init() {}

  setupCamera() {
    if (!this.controlUI || !this.scene) return;

    const SCENE_CAMERA_POSITION = new THREE.Vector3(0, 3, 10);
    const SCENE_CAMERA_LOOK_AT = new THREE.Vector3(0, 2, 0);
    const aspect = this.canvasEl.clientWidth / this.canvasEl.clientHeight;

    this.cameraServiceMap = {
      Perspective: new PerspectiveCameraService({
        aspect,
        controlUI: this.controlUI,
      }),
      Orthographic: new OrthographicCameraService({
        aspect,
        controlUI: this.controlUI,
      }),
    };

    this.cameraServiceMap["Perspective"].camera.position.copy(
      SCENE_CAMERA_POSITION,
    );
    this.cameraServiceMap["Orthographic"].camera.position.copy(
      SCENE_CAMERA_POSITION,
    );
    this.cameraServiceMap["Perspective"].camera.lookAt(SCENE_CAMERA_LOOK_AT);
    this.cameraServiceMap["Orthographic"].camera.lookAt(SCENE_CAMERA_LOOK_AT);

    const cameraService = this.cameraServiceMap[this.projection];
    cameraService.createControlUI();
    this.scene.add(cameraService.cameraHelper!);

    this.observerCamera = new THREE.PerspectiveCamera(47, aspect, 1, 1000);
    this.observerCamera.position.set(20, 3, 20);
  }

  setupControls() {
    const SCENE_CAMERA_TARGET = new THREE.Vector3(0, 2, 0);
    const pSceneCamera = this.cameraServiceMap["Perspective"].camera;
    const oSceneCamera = this.cameraServiceMap["Orthographic"].camera;

    const pSceneCameraControl = new OrbitControls(pSceneCamera, this.view1El);
    const oSceneCameraControl = new OrbitControls(oSceneCamera, this.view1El);
    const observerCameraControl = new OrbitControls(
      this.observerCamera,
      this.view2El,
    );

    pSceneCameraControl.target.copy(SCENE_CAMERA_TARGET);
    oSceneCameraControl.target.copy(SCENE_CAMERA_TARGET);
    pSceneCameraControl.update();
    oSceneCameraControl.update();

    switch (this.projection) {
      case "Perspective":
        pSceneCameraControl.enabled = true;
        oSceneCameraControl.enabled = false;
        break;
      case "Orthographic":
        pSceneCameraControl.enabled = false;
        oSceneCameraControl.enabled = true;
    }

    this.cameraServiceMap["Perspective"].orbitControls = pSceneCameraControl;
    this.cameraServiceMap["Orthographic"].orbitControls = oSceneCameraControl;
    this.cameraControls.push(
      pSceneCameraControl,
      oSceneCameraControl,
      observerCameraControl,
    );
  }

  setupModel() {
    const model = new Model();
    this.scene?.add(model.root);
  }

  changeProjection(projection: ProjectionType) {
    const prevCameraService = this.cameraServiceMap[this.projection];
    prevCameraService.reset();
    this.scene?.remove(prevCameraService.cameraHelper);

    this.projection = projection;
    const cameraService = this.cameraServiceMap[this.projection];
    cameraService.createControlUI();
    this.scene?.add(cameraService.cameraHelper);

    const pSceneCameraControl =
      this.cameraServiceMap["Perspective"].orbitControls;
    const oSceneCameraControl =
      this.cameraServiceMap["Orthographic"].orbitControls;
    if (pSceneCameraControl && oSceneCameraControl) {
      switch (this.projection) {
        case "Perspective":
          pSceneCameraControl.enabled = true;
          oSceneCameraControl.enabled = false;
          break;
        case "Orthographic":
          pSceneCameraControl.enabled = false;
          oSceneCameraControl.enabled = true;
      }
    }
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

    const cameraService = this.cameraServiceMap[this.projection];
    const sceneCamera = cameraService.camera;
    this.renderer.setScissorTest(true);

    // Render View 1
    const view1Aspect = this.setScissorForViewEl(this.view1El);
    switch (this.projection) {
      case "Perspective":
        if (sceneCamera instanceof THREE.PerspectiveCamera) {
          sceneCamera.aspect = view1Aspect;
          sceneCamera.updateProjectionMatrix();
        }
        break;
      case "Orthographic":
        if (sceneCamera instanceof THREE.OrthographicCamera) {
          sceneCamera.left = (ORTHOGRAPHIC_FRUSTUM_HEIGHT * view1Aspect) / -2;
          sceneCamera.right = (ORTHOGRAPHIC_FRUSTUM_HEIGHT * view1Aspect) / 2;
          sceneCamera.updateProjectionMatrix();
        }
    }

    cameraService.cameraHelper.update();
    cameraService.cameraHelper.visible = false;

    this.renderer.render(this.scene!, sceneCamera);

    // Render View 2
    const view2Aspect = this.setScissorForViewEl(this.view2El);
    this.observerCamera.aspect = view2Aspect;
    this.observerCamera.updateProjectionMatrix();

    cameraService.cameraHelper.visible = true;

    this.renderer.render(this.scene!, this.observerCamera);
  }

  dispose() {
    super.dispose();
    this.cameraControls.forEach((control) => control.dispose());
    this.controlUI?.clearAll();
  }
}

export default CamerasProject;
