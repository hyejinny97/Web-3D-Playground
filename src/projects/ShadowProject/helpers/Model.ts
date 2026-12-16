import * as THREE from "three";
import type { ModelType } from "../ShadowProject.types";
import {
  PLANE_SIZE,
  SPHERE_RADIUS,
  TILE1_COLOR,
  TILE2_COLOR,
} from "../ShadowProject.constants";

class Model implements ModelType {
  private texture!: THREE.CanvasTexture<HTMLCanvasElement>;
  root = new THREE.Group();

  constructor() {
    this.createTileTexture();
    this.createPlane();
    this.createSphere();
    this.createTorusKnot();
  }

  private createTileTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 100;
    canvas.height = 100;
    const context = canvas.getContext("2d");
    if (!context) {
      console.error("2D Context를 지원하지 않습니다.");
      return;
    }

    const tileWidth = canvas.width / 2;
    const tileHeight = canvas.height / 2;

    context.fillStyle = TILE1_COLOR;
    context.fillRect(0, 0, tileWidth, tileHeight);

    context.fillStyle = TILE2_COLOR;
    context.fillRect(tileWidth, 0, tileWidth, tileHeight);

    context.fillStyle = TILE2_COLOR;
    context.fillRect(0, tileHeight, tileWidth, tileHeight);

    context.fillStyle = TILE1_COLOR;
    context.fillRect(tileWidth, tileHeight, tileWidth, tileHeight);

    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.minFilter = THREE.NearestFilter;
    this.texture.wrapS = THREE.RepeatWrapping;
    this.texture.wrapT = THREE.RepeatWrapping;
    this.texture.repeat.set(PLANE_SIZE.width, PLANE_SIZE.height);
  }

  private createPlane() {
    const geometry = new THREE.PlaneGeometry(
      PLANE_SIZE.width,
      PLANE_SIZE.height,
    );
    const material = new THREE.MeshStandardMaterial({
      map: this.texture,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);

    this.root.add(mesh);
    mesh.rotateX(-Math.PI / 2);
    mesh.receiveShadow = true;
  }

  private createSphere() {
    const geometry = new THREE.SphereGeometry(SPHERE_RADIUS);
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#a78bfa"),
    });
    const mesh = new THREE.Mesh(geometry, material);

    this.root.add(mesh);
    mesh.position.set(
      PLANE_SIZE.width / 6,
      SPHERE_RADIUS,
      PLANE_SIZE.height / 4,
    );
    mesh.castShadow = true;
  }

  private createTorusKnot() {
    const geometry = new THREE.TorusKnotGeometry();
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#fb7185"),
    });
    const mesh = new THREE.Mesh(geometry, material);

    this.root.add(mesh);
    const box = new THREE.Box3().setFromObject(mesh);
    mesh.position.set(
      -PLANE_SIZE.width / 6,
      -box.min.y,
      -PLANE_SIZE.height / 6,
    );
    mesh.castShadow = true;
  }
}

export default Model;
