import * as THREE from "three";

export interface LoadManagerType {
  onStart: () => void;
  onProgress: (percent: number) => void;
  onLoad: () => void;
}

export interface MirrorBallType {
  model: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
  cubeCamera: THREE.CubeCamera;
  update: (renderer: THREE.WebGLRenderer, scene: THREE.Scene) => void;
}
