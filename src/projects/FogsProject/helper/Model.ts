import * as THREE from "three";
import type { ModelOptionType, ModelType } from "../FogsProject.types";
import {
  BOX_SIZE,
  CONE_RADIUS,
  MODEL_GAP,
  TORUS_RADIUS,
} from "../FogsProject.constants";
import type { ControlUIType } from "@/types/project";

const DEFAULT_OPTIONS = {
  fog: true,
} as const;

const GROUP_NAME = "Mesh Material";

class Model implements ModelType {
  private controlUI: ControlUIType;
  private then: number = 0;
  root = new THREE.Object3D();

  constructor({ controlUI }: { controlUI: ControlUIType }) {
    this.controlUI = controlUI;
    this.createBox();
    this.createTorus();
    this.createCone();
    this.initModels();
  }

  private createBox() {
    const geometry = new THREE.BoxGeometry(BOX_SIZE, BOX_SIZE, BOX_SIZE);
    const material = new THREE.MeshPhongMaterial({ color: "#f87171" });
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(
      -(BOX_SIZE / 2 + TORUS_RADIUS.outer / 2 + MODEL_GAP),
      0,
      0,
    );
    this.root.add(mesh);
  }

  private createTorus() {
    const geometry = new THREE.TorusGeometry(
      TORUS_RADIUS.inner,
      TORUS_RADIUS.outer - TORUS_RADIUS.inner,
    );
    const material = new THREE.MeshPhongMaterial({ color: "#fbbf24" });
    const mesh = new THREE.Mesh(geometry, material);

    this.root.add(mesh);
  }

  private createCone() {
    const geometry = new THREE.ConeGeometry(CONE_RADIUS);
    const material = new THREE.MeshPhongMaterial({ color: "#a78bfa" });
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(
      CONE_RADIUS / 2 + TORUS_RADIUS.outer / 2 + MODEL_GAP,
      0,
      0,
    );
    this.root.add(mesh);
  }

  private initModels() {
    Object.keys(DEFAULT_OPTIONS).forEach((key) => {
      const prop = key as keyof ModelOptionType;
      this.updateModels(prop, DEFAULT_OPTIONS[prop]);
    });
  }

  private updateModels<T extends keyof THREE.MeshPhongMaterial>(
    prop: T,
    value: THREE.MeshPhongMaterial[T],
  ) {
    this.root.children.forEach((model) => {
      if (model instanceof THREE.Mesh) {
        model.material[prop] = value;
        model.material.needsUpdate = true;
      }
    });
  }

  update(time: number) {
    const delta = time - this.then;
    this.then = time;

    const deltaInSecond = delta * 0.001;
    this.root.children.forEach((mesh) => {
      mesh.rotation.x += deltaInSecond;
      mesh.rotation.y += deltaInSecond;
    });
  }

  createControlUI() {
    this.controlUI.add(GROUP_NAME, [
      {
        type: "checkbox",
        label: "fog",
        initValue: DEFAULT_OPTIONS.fog,
        update: (value) => this.updateModels("fog", value),
      },
    ]);
  }

  reset() {
    this.controlUI.removeGroup(GROUP_NAME);
    this.initModels();
  }
}

export default Model;
