import * as THREE from "three";
import type { ModelType } from "../ShadowProject.types";
import {
  MODEL_NAME,
  PLANE_SIZE,
  SPHERE_RADIUS,
  TILE1_COLOR,
  TILE2_COLOR,
  WALL_HEIGHT,
} from "../ShadowProject.constants";

class Model implements ModelType {
  private texture!: THREE.CanvasTexture<HTMLCanvasElement>;
  root = new THREE.Group();

  constructor() {
    this.createTileTexture();
    this.createPlane();
    this.createSphere();
    this.createTorusKnot();
    this.createWall();
    this.hideWall();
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

  private createWall() {
    const xAxisGeometry = new THREE.PlaneGeometry(
      PLANE_SIZE.height,
      WALL_HEIGHT,
    );
    const zAxisGeometry = new THREE.PlaneGeometry(
      PLANE_SIZE.width,
      WALL_HEIGHT,
    );
    const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide });

    const wall = new THREE.Group();
    const leftWall = new THREE.Mesh(xAxisGeometry, material);
    const rightWall = new THREE.Mesh(xAxisGeometry, material);
    const backWall = new THREE.Mesh(zAxisGeometry, material);

    leftWall.rotateY(Math.PI / 2);
    leftWall.position.set(-PLANE_SIZE.width / 2, WALL_HEIGHT / 2, 0);

    rightWall.rotateY(-Math.PI / 2);
    rightWall.position.set(PLANE_SIZE.width / 2, WALL_HEIGHT / 2, 0);

    backWall.position.set(0, WALL_HEIGHT / 2, -PLANE_SIZE.height / 2);

    wall.name = MODEL_NAME.wall;
    wall.add(leftWall, rightWall, backWall);
    this.root.add(wall);
    wall.children.forEach((w) => (w.receiveShadow = true));
  }

  showWall() {
    const wall = this.root.getObjectByName(MODEL_NAME.wall);
    if (wall) {
      wall.visible = true;
    }
  }

  hideWall() {
    const wall = this.root.getObjectByName(MODEL_NAME.wall);
    if (wall) {
      wall.visible = false;
    }
  }
}

export default Model;
