import * as THREE from "three";
import type { ModelType } from "../DynamicEnvMapProject.types";
import { BALL_RADIUS } from "../DynamicEnvMapProject.constants";

class Model implements ModelType {
  private ballGeo = new THREE.SphereGeometry(BALL_RADIUS);
  root = new THREE.Object3D();

  constructor() {
    this.createGreenBall();
    this.createGoldBall();
  }

  private createGreenBall() {
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#03fc6b"),
      roughness: 0,
      metalness: 1,
    });
    const greenBall = new THREE.Mesh(this.ballGeo, material);

    this.root.add(greenBall);
    greenBall.position.set(-BALL_RADIUS * 2, 0, 0);
  }

  private createGoldBall() {
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ffea00"),
      roughness: 0,
      metalness: 1,
    });
    const goldBall = new THREE.Mesh(this.ballGeo, material);

    this.root.add(goldBall);
    goldBall.position.set(BALL_RADIUS * 2, 0, 0);
  }
}

export default Model;
