import { useLayoutEffect, useRef, useState, type ChangeEvent } from "react";
import CamerasProject from "@/projects/CamerasProject";
import type { Project } from "@/types/project";
import useControl from "@/hooks/useControl";
import Stack from "@jinni-labs/ui/Stack";
import Divider from "@jinni-labs/ui/Divider";
import Box from "@jinni-labs/ui/Box";
import RadioGroup from "@jinni-labs/ui/RadioGroup";
import Radio from "@jinni-labs/ui/Radio";
import Label from "@jinni-labs/ui/Label";
import type { ProjectionType } from "@/projects/CamerasProject/CamerasProject.types";
import { PROJECTION } from "@/projects/CamerasProject/CamerasProject.constants";

const PROJECTION_LIST = [
  PROJECTION.perspective,
  PROJECTION.orthographic,
] as const;

const CamerasCanvas = () => {
  const projectRef = useRef<CamerasProject>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const view1Ref = useRef<HTMLDivElement>(null);
  const view2Ref = useRef<HTMLDivElement>(null);
  const { add, remove, removeGroup, clearAll } = useControl();
  const [selectedProjection, setSelectedProjection] = useState<ProjectionType>(
    PROJECTION.perspective,
  );

  const select = (event: ChangeEvent<HTMLInputElement>) => {
    const projection = event.target.value as ProjectionType;
    projectRef.current?.changeProjection(projection);
    setSelectedProjection(projection);
  };

  useLayoutEffect(() => {
    const container = containerRef.current;
    const view1El = view1Ref.current;
    const view2El = view2Ref.current;
    if (!container || !view1El || !view2El) return;

    const canvasEl = document.createElement("canvas");
    canvasEl.className = "w-full h-full";
    canvasEl.id = String(Date.now());
    container.appendChild(canvasEl);

    const project = new CamerasProject({
      canvasEl,
      controlUI: { add, remove, removeGroup, clearAll },
      view1El,
      view2El,
    }) satisfies Project;
    if ((project as Project).loop) project.renderLoop();
    else project.render();
    projectRef.current = project;

    return () => {
      project.dispose();
      container.removeChild(canvasEl);
    };
  }, [add, remove, removeGroup, clearAll]);

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />
      <Stack
        id="view-container"
        className="absolute top-0 left-0 w-full h-full"
        direction="row"
        divider={<Divider orientation="vertical" />}
      >
        <div ref={view1Ref} id="view1" className="w-full h-full" />
        <div ref={view2Ref} id="view2" className="w-full h-full" />
      </Stack>
      (
      <Box
        className="absolute bottom-2.5 left-1/2 -translate-1/2 p-2.5 bg-[#fffa]"
        round="sm"
      >
        <RadioGroup
          name="projection"
          value={selectedProjection}
          onChange={select}
        >
          <Stack direction="row" spacing={10}>
            {PROJECTION_LIST.map((projection) => (
              <Label
                className="whitespace-nowrap"
                key={projection}
                content={projection}
                size="sm"
              >
                <Radio value={projection} />
              </Label>
            ))}
          </Stack>
        </RadioGroup>
      </Box>
      )
    </div>
  );
};

export default CamerasCanvas;
