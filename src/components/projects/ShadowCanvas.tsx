import { useLayoutEffect, useRef, useState, type ChangeEvent } from "react";
import ShadowProject from "@/projects/ShadowProject";
import type { Project } from "@/types/project";
import useControl from "@/hooks/useControl";
import type { LightType } from "@/projects/ShadowProject/ShadowProject.types";
import { LIGHTS } from "@/projects/ShadowProject/ShadowProject.constants";
import Stack from "@jinni-labs/ui/Stack";
import Box from "@jinni-labs/ui/Box";
import RadioGroup from "@jinni-labs/ui/RadioGroup";
import Radio from "@jinni-labs/ui/Radio";
import Label from "@jinni-labs/ui/Label";

const LIGHT_LIST = [LIGHTS.directional, LIGHTS.point, LIGHTS.spot] as const;

const ShadowCanvas = () => {
  const projectRef = useRef<ShadowProject>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { add, remove, removeGroup, clearAll } = useControl();
  const [selectedLight, setSelectedLight] = useState<LightType>(
    LIGHTS.directional,
  );

  const select = (event: ChangeEvent<HTMLInputElement>) => {
    const light = event.target.value as LightType;
    projectRef.current?.changeLight(light);
    setSelectedLight(light);
  };

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvasEl = document.createElement("canvas");
    canvasEl.className = "w-full h-full";
    canvasEl.id = String(Date.now());
    container.appendChild(canvasEl);

    const project = new ShadowProject({
      canvasEl,
      controlUI: { add, remove, removeGroup, clearAll },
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
    <div ref={containerRef} className="relative w-full h-full">
      <Box
        className="absolute bottom-2.5 left-1/2 -translate-1/2 p-2.5 bg-[#fffa]"
        round="sm"
      >
        <RadioGroup name="light" value={selectedLight} onChange={select}>
          <Stack direction="row" spacing={10}>
            {LIGHT_LIST.map((light) => (
              <Label
                className="whitespace-nowrap"
                key={light}
                content={light}
                size="sm"
              >
                <Radio value={light} />
              </Label>
            ))}
          </Stack>
        </RadioGroup>
      </Box>
    </div>
  );
};

export default ShadowCanvas;
