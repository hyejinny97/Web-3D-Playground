import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helpers/Model";

@RenderLoop()
class CamerasProject extends BaseProject {
  setupModel() {
    const model = new Model();
    this.scene?.add(model.root);
  }
}

export default CamerasProject;
