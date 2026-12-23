import BaseProject from "../BaseProject";
import { RenderLoop } from "@/decorators/renderLoop";
import Model from "./helper/Model";
import CameraZoomHelper from "@/helpers/CameraZoomHelper";

@RenderLoop()
class FogsProject extends BaseProject {
  declare private model: Model;

  setupModel() {
    this.model = new Model();
    this.scene?.add(this.model.root);

    const zoomHelper = new CameraZoomHelper(this.camera!);
    zoomHelper.fit({ obj: this.scene! });
  }

  update(time: number) {
    this.model?.update(time);
  }
}

export default FogsProject;
