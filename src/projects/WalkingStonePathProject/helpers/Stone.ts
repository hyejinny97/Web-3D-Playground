import * as THREE from "three";
import * as YUKA from "yuka";
import type { StoneType } from "../WalkingStonePathProject.types";
import {
  GLTFLoader,
  SkeletonUtils,
  type GLTF,
} from "three/examples/jsm/Addons.js";
import { GROUND_SIZE } from "../WalkingStonePathProject.constants";

class Stone implements StoneType {
  private loadingManager: THREE.LoadingManager;
  private count!: number;
  private gltf: GLTF | null = null;
  models: THREE.Object3D[] = [];
  entities: YUKA.GameEntity[] = [];

  constructor({
    loadingManager,
    count,
  }: {
    loadingManager: THREE.LoadingManager;
    count: number;
  }) {
    this.loadingManager = loadingManager;
    this.count = count;
  }

  async init() {
    await this.loadGLTF();
    this.setupModels();
    this.setupEntities();
    this.transformEntities();
    this.entities.forEach((entity, idx) =>
      this.connectEntityToModel(entity!, this.models[idx]),
    );
    this.calculateBoundingRadius();
  }

  private async loadGLTF() {
    const loader = new GLTFLoader(this.loadingManager);
    this.gltf = await loader.loadAsync("/models/stone.glb");

    const SIZE = 0.0025;
    this.gltf.scene.scale.set(SIZE, SIZE, SIZE);
    this.gltf.scene.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(this.gltf.scene);
    const center = box.getCenter(new THREE.Vector3());
    this.gltf.scene.position.set(-center.x, -box.min.y, -center.z);
  }

  private setupModels() {
    if (!this.gltf) return;

    Array(this.count)
      .fill(0)
      .forEach(() => {
        const model = SkeletonUtils.clone(this.gltf!.scene);
        const group = new THREE.Group();
        group.add(model);
        this.models.push(group);
      });
  }

  private setupEntities() {
    Array(this.count)
      .fill(0)
      .forEach(() => {
        const entity = new YUKA.GameEntity();
        this.entities.push(entity);
      });
  }

  private connectEntityToModel(entity: YUKA.GameEntity, model: THREE.Object3D) {
    model.matrixAutoUpdate = false;
    entity.setRenderComponent(model, this.sync);
  }

  private sync(entity: YUKA.GameEntity, renderComponent: THREE.Object3D) {
    renderComponent.matrix.copy(entity.worldMatrix as unknown as THREE.Matrix4);
  }

  private transformEntities() {
    const ATTEMPTS_LIMIT = this.count * 7;
    const box = new THREE.Box3().setFromObject(this.models[0]);
    const size = box.getSize(new THREE.Vector3());
    const placedPositions: THREE.Vector3Like[] = [];
    let attempts = 0;

    const getDistance = (
      a: THREE.Vector3Like,
      b: THREE.Vector3Like,
    ): number => {
      return Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
    };

    const isOverlap = (
      position: THREE.Vector3Like,
      minDistance: number,
    ): boolean => {
      if (ATTEMPTS_LIMIT < attempts) return false;
      attempts++;
      return placedPositions.some(
        (placedPosition) =>
          getDistance(placedPosition, position) <= minDistance,
      );
    };

    const calculatePosition = (scaleSize: number): THREE.Vector3Like => {
      const minDistance = size.length() * scaleSize * 0.8;
      const position = {
        x: (Math.random() - 0.5) * GROUND_SIZE.width ** 0.5,
        y: 0,
        z: (Math.random() - 0.5) * GROUND_SIZE.height ** 0.5,
      };

      if (isOverlap(position, minDistance)) {
        return calculatePosition(scaleSize);
      } else {
        placedPositions.push(position);
        return position;
      }
    };

    this.entities.forEach((entity) => {
      const scaleSize = Math.random() + 1;
      const { x, y, z } = calculatePosition(scaleSize);

      entity.scale.set(scaleSize, scaleSize, scaleSize);
      entity.rotation.fromEuler(0, -2 * Math.PI * Math.random(), 0);
      entity.position.set(x, y, z);
    });
  }

  private calculateBoundingRadius() {
    this.models.forEach((model, idx) => {
      const box = new THREE.Box3().setFromObject(model);
      const sphere = new THREE.Sphere();
      box.getBoundingSphere(sphere);
      const entity = this.entities[idx];
      entity.boundingRadius = sphere.radius;
    });
  }
}

export default Stone;
