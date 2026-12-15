import { useLayoutEffect, useRef, useState, type ChangeEvent } from "react";
import LightsProject from "@/projects/LightsProject";
import type { Project } from "@/types/project";
import useControl from "@/hooks/useControl";
import Stack from "@jinni-labs/ui/Stack";
import Box from "@jinni-labs/ui/Box";
import RadioGroup from "@jinni-labs/ui/RadioGroup";
import Radio from "@jinni-labs/ui/Radio";
import Label from "@jinni-labs/ui/Label";
import { LIGHTS } from "@/projects/LightsProject/LightsProject.constants";
import type { LightType } from "@/projects/LightsProject/LightsProject.types";

const LIGHT_LIST = [
  LIGHTS.ambient,
  LIGHTS.hemisphere,
  LIGHTS.directional,
  LIGHTS.point,
  LIGHTS.spot,
  LIGHTS.rectArea,
] as const;

const LightsCanvas = () => {
  const projectRef = useRef<LightsProject>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { add, remove, removeGroup, clearAll } = useControl();
  const [selectedLight, setSelectedLight] = useState<LightType>(LIGHTS.ambient);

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

    const project = new LightsProject({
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

export default LightsCanvas;
