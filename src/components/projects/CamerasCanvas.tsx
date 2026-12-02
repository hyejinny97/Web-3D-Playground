import { useLayoutEffect, useRef } from "react";
import CamerasProject from "@/projects/CamerasProject";
import type { Project } from "@/types/project";
import useControl from "@/hooks/useControl";
import Stack from "@jinni-labs/ui/Stack";
import Divider from "@jinni-labs/ui/Divider";

const CamerasCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const view1Ref = useRef<HTMLDivElement>(null);
  const view2Ref = useRef<HTMLDivElement>(null);
  const { add, remove, removeGroup, clearAll } = useControl();

  useLayoutEffect(() => {
    const container = containerRef.current;
    const view1El = view1Ref.current;
    const view2El = view2Ref.current;
    if (!container || !view1El || !view2El) return;

    const canvasEl = document.createElement("canvas");
    canvasEl.className = "w-full h-full";
    canvasEl.id = String(Date.now());
    container.appendChild(canvasEl);

    const project: Project = new CamerasProject({
      canvasEl,
      controlUI: { add, remove, removeGroup, clearAll },
      view1El,
      view2El,
    });
    if (project.loop) project.renderLoop();
    else project.render();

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
    </div>
  );
};

export default CamerasCanvas;
