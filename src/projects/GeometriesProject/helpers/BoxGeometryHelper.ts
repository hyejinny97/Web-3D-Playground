import * as THREE from "three";
import type { GeometryHelper } from "../GeometriesProject.types";
import type { ConstructorProps } from "@/types/project";

const DEFAULT_ARGS = {
  width: 1,
  height: 1,
  depth: 1,
  widthSegments: 1,
  heightSegments: 1,
  depthSegments: 1,
};

class BoxGeometryHelper implements GeometryHelper {
  private controlUIGroupName = "BoxGeometry";
  private args = JSON.parse(JSON.stringify(DEFAULT_ARGS));

  createGeometry() {
    return new THREE.BoxGeometry(
      this.args.width,
      this.args.height,
      this.args.depth,
      this.args.widthSegments,
      this.args.heightSegments,
      this.args.depthSegments,
    );
  }

  createControlUI(
    controlUI: NonNullable<ConstructorProps["controlUI"]>,
    update: () => void,
  ) {
    controlUI.add(this.controlUIGroupName, [
      {
        type: "range",
        label: "width",
        min: 1,
        max: 2,
        step: 0.5,
        marks: true,
        initValue: this.args.width,
        update: (value) => {
          this.args.width = value;
          update();
        },
      },
      {
        type: "range",
        label: "height",
        min: 1,
        max: 2,
        step: 0.5,
        marks: true,
        initValue: this.args.height,
        update: (value) => {
          this.args.height = value;
          update();
        },
      },
      {
        type: "range",
        label: "depth",
        min: 1,
        max: 2,
        step: 0.5,
        marks: true,
        initValue: this.args.depth,
        update: (value) => {
          this.args.depth = value;
          update();
        },
      },
      {
        type: "range",
        label: "widthSegments",
        min: 1,
        max: 5,
        step: 1,
        marks: true,
        initValue: this.args.widthSegments,
        update: (value) => {
          this.args.widthSegments = value;
          update();
        },
      },
      {
        type: "range",
        label: "heightSegments",
        min: 1,
        max: 5,
        step: 1,
        marks: true,
        initValue: this.args.heightSegments,
        update: (value) => {
          this.args.heightSegments = value;
          update();
        },
      },
      {
        type: "range",
        label: "depthSegments",
        min: 1,
        max: 5,
        step: 1,
        marks: true,
        initValue: this.args.depthSegments,
        update: (value) => {
          this.args.depthSegments = value;
          update();
        },
      },
    ]);
  }

  reset(
    controlUI: NonNullable<ConstructorProps["controlUI"]>,
    update: () => void,
  ) {
    this.args = JSON.parse(JSON.stringify(DEFAULT_ARGS));
    update();
    controlUI.removeGroup(this.controlUIGroupName);
  }
}

export default BoxGeometryHelper;
