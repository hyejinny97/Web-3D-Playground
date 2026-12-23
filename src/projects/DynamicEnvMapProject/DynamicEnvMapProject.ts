import * as THREE from "three";
import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import CameraZoomHelper from "@/helpers/CameraZoomHelper";
import Reflector from "./helper/Reflector";
import {
  PLANE_SIZE,
  SPHERE_POSITION_Y,
  SPHERE_RADIUS,
} from "./DynamicEnvMapProject.constants";

@RenderLoop()
class DynamicEnvMapProject extends BaseProject {
  declare private plane: Reflector;
  declare private sphere: Reflector;
  declare private torus: Reflector;

  setupLight() {
    const ambientLight = new THREE.AmbientLight("white", 0.5);
    const directionalLight = new THREE.DirectionalLight("white", 10);
    directionalLight.position.set(2, 2, 2);
    this.scene?.add(ambientLight);
    this.scene?.add(directionalLight);
  }

  setupCamera() {
    super.setupCamera();
    const zoomHelper = new CameraZoomHelper(this.camera!);
    zoomHelper.fitAreaWithOffsetY({
      area: { width: PLANE_SIZE.width, depth: PLANE_SIZE.height },
      offsetY: SPHERE_POSITION_Y * 2.5,
      distanceFactor: 1.5,
    });
  }

  setupControls() {
    super.setupControls();
    if (this.controls) {
      this.controls.target.set(0, SPHERE_POSITION_Y, 0);
      this.controls.update();
    }
  }

  setupModel() {
    this.plane = new Reflector({
      geometry: new THREE.PlaneGeometry(PLANE_SIZE.width, PLANE_SIZE.height),
    });
    this.plane.model.rotateX(-Math.PI / 2);
    this.scene?.add(this.plane.model);
    this.scene?.add(this.plane.cubeCamera);

    this.sphere = new Reflector({
      geometry: new THREE.SphereGeometry(SPHERE_RADIUS),
    });
    this.sphere.model.position.set(0, SPHERE_POSITION_Y, 0);
    this.scene?.add(this.sphere.model);
    this.scene?.add(this.sphere.cubeCamera);

    const innerRadius = SPHERE_RADIUS * 1.2;
    const tubeRadius = (SPHERE_POSITION_Y - innerRadius) * 0.2;
    this.torus = new Reflector({
      geometry: new THREE.TorusGeometry(innerRadius + tubeRadius, tubeRadius),
    });
    this.torus.model.position.set(0, SPHERE_POSITION_Y, 0);
    this.scene?.add(this.torus.model);
    this.scene?.add(this.torus.cubeCamera);
  }

  rotateTorus(time: number) {
    time *= 0.001; // 단위: s
    if (this.torus) {
      this.torus.model.rotation.x = 2 * Math.PI * Math.sin(time * 0.1);
      this.torus.model.rotation.y = 2 * Math.PI * Math.cos(time * 0.1);
    }
  }

  update(time: number) {
    this.rotateTorus(time);
    this.plane?.update(this.renderer!, this.scene!);
    this.sphere?.update(this.renderer!, this.scene!);
    this.torus?.update(this.renderer!, this.scene!);
  }
}

export default DynamicEnvMapProject;
