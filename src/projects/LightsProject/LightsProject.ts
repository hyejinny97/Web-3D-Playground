import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helpers/Model";
import { PLANE_SIZE, SPHERE_RADIUS } from "./LightsProject.constants";

@RenderLoop()
class LightsProject extends BaseProject {
  setupCamera() {
    super.setupCamera();
    if (this.camera) {
      this.camera.position.set(
        0,
        SPHERE_RADIUS * 2,
        PLANE_SIZE.height / 2 + PLANE_SIZE.height ** 0.5,
      );
    }
  }

  setupControls() {
    super.setupControls();
    if (this.controls) {
      this.controls.target.set(0, SPHERE_RADIUS * 2, 0);
      this.controls.update();
    }
  }

  setupModel() {
    const model = new Model();
    this.scene?.add(model.root);
  }
}

export default LightsProject;
