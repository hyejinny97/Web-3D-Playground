import * as THREE from "three";
import type {
  WorldMapServiceType,
  WorldMapShapeType,
} from "../CameraControlsProject.types";
import { WORLD_MAP_SHAPE } from "../CameraControlsProject.constants";

class WorldMapService implements WorldMapServiceType {
  private loadingManager: THREE.LoadingManager;
  private initShape: WorldMapShapeType;
  private texture: THREE.Texture | null = null;
  private modelMap: Map<WorldMapShapeType, THREE.Mesh> = new Map();
  private _model: THREE.Object3D = new THREE.Group();

  constructor({
    loadingManager,
    initShape,
  }: {
    loadingManager: THREE.LoadingManager;
    initShape: WorldMapShapeType;
  }) {
    this.loadingManager = loadingManager;
    this.initShape = initShape;
  }

  get model() {
    return this._model;
  }

  async init() {
    await this.loadTexture();
    this.setupSphereModel();
    this.setupPlaneModel();
    this.visibleOnly(this.initShape);
  }

  private async loadTexture() {
    const loader = new THREE.TextureLoader(this.loadingManager);
    this.texture = await loader.loadAsync("/textures/world-map.jpg");
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.magFilter = THREE.NearestFilter;
  }

  private setupSphereModel() {
    const geometry = new THREE.SphereGeometry(1.5);
    const material = new THREE.MeshPhongMaterial({
      map: this.texture,
    });
    const mesh = new THREE.Mesh(geometry, material);

    mesh.name = WORLD_MAP_SHAPE.sphere;
    this.modelMap.set(WORLD_MAP_SHAPE.sphere, mesh);
    this._model.add(mesh);
  }

  private setupPlaneModel() {
    const geometry = new THREE.PlaneGeometry(10, 5);
    const material = new THREE.MeshPhongMaterial({
      map: this.texture,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotateX(-Math.PI / 2);

    mesh.name = WORLD_MAP_SHAPE.plane;
    this.modelMap.set(WORLD_MAP_SHAPE.plane, mesh);
    this._model.add(mesh);
  }

  private visibleOnly(shape: WorldMapShapeType) {
    [...this.modelMap].forEach(([, model]) => {
      if (model.name === shape) model.visible = true;
      else model.visible = false;
    });
  }

  changeModel(shape: WorldMapShapeType) {
    const newModel = this.modelMap.get(shape);
    if (newModel) {
      this.visibleOnly(shape);
      this._model = newModel;
    }
  }
}

export default WorldMapService;
