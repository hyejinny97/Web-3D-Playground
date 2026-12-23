import * as THREE from "three";

export interface ReflectorType {
  model: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhongMaterial>;
  cubeCamera: THREE.CubeCamera;
  update: (renderer: THREE.WebGLRenderer, scene: THREE.Scene) => void;
}
