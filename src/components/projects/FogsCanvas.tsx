import { useLayoutEffect, useRef, useState, type ChangeEvent } from "react";
import FogsProject from "@/projects/FogsProject";
import type { Project } from "@/types/project";
import useControl from "@/hooks/useControl";
import { FOGS } from "@/projects/FogsProject/FogsProject.constants";
import Stack from "@jinni-labs/ui/Stack";
import Box from "@jinni-labs/ui/Box";
import RadioGroup from "@jinni-labs/ui/RadioGroup";
import Radio from "@jinni-labs/ui/Radio";
import Label from "@jinni-labs/ui/Label";
import type { FogType } from "@/projects/FogsProject/FogsProject.types";

const FOG_LIST = [FOGS.fog1, FOGS.fog2] as const;

const FogsCanvas = () => {
  const projectRef = useRef<FogsProject>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { add, remove, removeGroup, clearAll } = useControl();
  const [selectedFog, setSelectedFog] = useState<FogType>(FOGS.fog1);

  const select = (event: ChangeEvent<HTMLInputElement>) => {
    const fog = event.target.value as FogType;
    projectRef.current?.changeFog(fog);
    setSelectedFog(fog);
  };

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvasEl = document.createElement("canvas");
    canvasEl.className = "w-full h-full";
    canvasEl.id = String(Date.now());
    container.appendChild(canvasEl);

    const project = new FogsProject({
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
        <RadioGroup name="fog" value={selectedFog} onChange={select}>
          <Stack direction="row" spacing={10}>
            {FOG_LIST.map((fog) => (
              <Label
                className="whitespace-nowrap"
                key={fog}
                content={fog}
                size="sm"
              >
                <Radio value={fog} />
              </Label>
            ))}
          </Stack>
        </RadioGroup>
      </Box>
    </div>
  );
};

export default FogsCanvas;
