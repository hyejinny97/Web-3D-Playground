import { useLayoutEffect, useRef, useState, type ChangeEvent } from "react";
import CameraControlsProject from "@/projects/CameraControlsProject";
import type { Project } from "@/types/project";
import useLoad from "@/hooks/useLoading";
import useControl from "@/hooks/useControl";
import Loading from "../Loading";
import Box from "@jinni-labs/ui/Box";
import RadioGroup from "@jinni-labs/ui/RadioGroup";
import Radio from "@jinni-labs/ui/Radio";
import Label from "@jinni-labs/ui/Label";
import Stack from "@jinni-labs/ui/Stack";
import { CONTROLS } from "@/projects/CameraControlsProject/CameraControlsProject.constants";
import type { ControlType } from "@/projects/CameraControlsProject/CameraControlsProject.types";

const CONTROLS_LIST = [
  CONTROLS.orbit,
  CONTROLS.trackball,
  CONTROLS.map,
] as const;

const CameraControlsCanvas = () => {
  const projectRef = useRef<CameraControlsProject>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isLoading, progress, loadStart, loading, loadComplete } = useLoad();
  const { add, remove, removeGroup, clearAll } = useControl();
  const [selectedControl, setSelectedControl] = useState<ControlType>(
    CONTROLS.orbit,
  );

  const select = (event: ChangeEvent<HTMLInputElement>) => {
    const control = event.target.value as ControlType;
    projectRef.current?.changeControl(control);
    setSelectedControl(control);
  };

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvasEl = document.createElement("canvas");
    canvasEl.className = "w-full h-full";
    canvasEl.id = String(Date.now());
    container.appendChild(canvasEl);

    const project = new CameraControlsProject({
      canvasEl,
      controlUI: { add, remove, removeGroup, clearAll },
      loadManager: {
        onStart: loadStart,
        onProgress: loading,
        onLoad: loadComplete,
      },
    }) satisfies Project;
    if ((project as Project).loop) project.renderLoop();
    else project.render();
    projectRef.current = project;

    return () => {
      project.dispose();
      container.removeChild(canvasEl);
    };
  }, [add, remove, removeGroup, clearAll, loadStart, loading, loadComplete]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {isLoading && <Loading progress={progress} helpText="Loading files..." />}
      <Box
        className="absolute bottom-2.5 left-1/2 -translate-1/2 p-2.5 bg-[#fffa]"
        round="sm"
      >
        <RadioGroup name="control" value={selectedControl} onChange={select}>
          <Stack direction="row" spacing={10}>
            {CONTROLS_LIST.map((control) => (
              <Label
                className="whitespace-nowrap"
                key={control}
                content={control}
                size="sm"
              >
                <Radio value={control} />
              </Label>
            ))}
          </Stack>
        </RadioGroup>
      </Box>
    </div>
  );
};

export default CameraControlsCanvas;
