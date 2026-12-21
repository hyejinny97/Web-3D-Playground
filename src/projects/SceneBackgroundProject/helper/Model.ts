import * as THREE from "three";
import type { ModelType } from "../SceneBackgroundProject.types";
import {
  SPHERE_NAME,
  SPHERE_RADIUS,
} from "../SceneBackgroundProject.constants";

class Model implements ModelType {
  private sphereGeo = new THREE.SphereGeometry(SPHERE_RADIUS);
  root = new THREE.Object3D();

  constructor() {
    this.createGoldSphere();
    this.createTransparentSphere();
  }

  private createGoldSphere() {
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ffea00"),
      roughness: 0,
      metalness: 1,
    });
    const mesh = new THREE.Mesh(this.sphereGeo, material);
    mesh.name = SPHERE_NAME.gold;

    this.root.add(mesh);
    mesh.position.set(SPHERE_RADIUS * 2, 0, 0);
  }

  private createTransparentSphere() {
    const material = new THREE.MeshPhysicalMaterial({
      roughness: 0,
      metalness: 0,
      transmission: 1,
      ior: 2.333,
    });
    const mesh = new THREE.Mesh(this.sphereGeo, material);
    mesh.name = SPHERE_NAME.transparent;

    this.root.add(mesh);
    mesh.position.set(-SPHERE_RADIUS * 2, 0, 0);
  }

  addEmissiveToGoldSphere() {
    const goldSphere = this.root.getObjectByName(SPHERE_NAME.gold);
    if (!goldSphere || !(goldSphere instanceof THREE.Mesh)) return;

    goldSphere.material.emissive = new THREE.Color("#ffea00");
    goldSphere.material.emissiveIntensity = 0.5;
  }

  removeEmissiveToGoldSphere() {
    const goldSphere = this.root.getObjectByName(SPHERE_NAME.gold);
    if (!goldSphere || !(goldSphere instanceof THREE.Mesh)) return;

    goldSphere.material.emissive = null;
    goldSphere.material.emissiveIntensity = null;
  }
}

export default Model;
