import * as THREE from "three";
import type { ModelType } from "../SceneBackgroundProject.types";
import { SPHERE_RADIUS } from "../SceneBackgroundProject.constants";

class Model implements ModelType {
  private sphereGeo = new THREE.SphereGeometry(SPHERE_RADIUS);
  root = new THREE.Object3D();

  constructor() {
    this.createYellowSphere();
    this.createTransparentSphere();
  }

  private createYellowSphere() {
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("yellow"),
      roughness: 0,
      metalness: 1,
    });
    const mesh = new THREE.Mesh(this.sphereGeo, material);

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

    this.root.add(mesh);
    mesh.position.set(-SPHERE_RADIUS * 2, 0, 0);
  }
}

export default Model;
