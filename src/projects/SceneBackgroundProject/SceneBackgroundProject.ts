import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helper/Model";
import CameraZoomHelper from "@/helpers/CameraZoomHelper";

@RenderLoop()
class SceneBackgroundProject extends BaseProject {
  setupModel() {
    const model = new Model();
    this.scene?.add(model.root);

    const zoomHelper = new CameraZoomHelper(this.camera!);
    zoomHelper.fit({ obj: this.scene!, margin: 0.5 });
  }
}

export default SceneBackgroundProject;
