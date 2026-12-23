import * as THREE from "three";

export interface ModelType {
  root: THREE.Object3D;
  update: (time: number) => void; // 단위: ms
}
