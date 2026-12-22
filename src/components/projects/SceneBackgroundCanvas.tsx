import { useLayoutEffect, useRef, useState, type ChangeEvent } from "react";
import SceneBackgroundProject from "@/projects/SceneBackgroundProject";
import type { Project } from "@/types/project";
import useLoad from "@/hooks/useLoading";
import Loading from "../Loading";
import { BACKGROUND } from "@/projects/SceneBackgroundProject/SceneBackgroundProject.constants";
import type { BackgroundType } from "@/projects/SceneBackgroundProject/SceneBackgroundProject.types";
import Stack from "@jinni-labs/ui/Stack";
import Box from "@jinni-labs/ui/Box";
import RadioGroup from "@jinni-labs/ui/RadioGroup";
import Radio from "@jinni-labs/ui/Radio";
import Label from "@jinni-labs/ui/Label";

const BACKGROUND_LIST = [
  BACKGROUND.color,
  BACKGROUND.simpleMap,
  BACKGROUND.cubeMap,
  BACKGROUND.rectMap,
] as const;

const SceneBackgroundCanvas = () => {
  const projectRef = useRef<SceneBackgroundProject>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isLoading, progress, loadStart, loading, loadComplete } = useLoad();
  const [selectedBackground, setSelectedBackground] = useState<BackgroundType>(
    BACKGROUND.color,
  );

  const select = (event: ChangeEvent<HTMLInputElement>) => {
    const background = event.target.value as BackgroundType;
    projectRef.current?.changeBackground(background);
    setSelectedBackground(background);
  };

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvasEl = document.createElement("canvas");
    canvasEl.className = "w-full h-full";
    canvasEl.id = String(Date.now());
    container.appendChild(canvasEl);

    const project = new SceneBackgroundProject({
      canvasEl,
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
  }, [loadStart, loading, loadComplete]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {isLoading ? (
        <Loading progress={progress} helpText="Loading files..." />
      ) : (
        <Box
          className="absolute bottom-2.5 left-1/2 -translate-1/2 p-2.5 bg-[#fffa]"
          round="sm"
        >
          <RadioGroup
            name="background"
            value={selectedBackground}
            onChange={select}
          >
            <Stack direction="row" spacing={10}>
              {BACKGROUND_LIST.map((background) => (
                <Label
                  className="whitespace-nowrap"
                  key={background}
                  content={background}
                  size="sm"
                >
                  <Radio value={background} />
                </Label>
              ))}
            </Stack>
          </RadioGroup>
        </Box>
      )}
    </div>
  );
};

export default SceneBackgroundCanvas;
