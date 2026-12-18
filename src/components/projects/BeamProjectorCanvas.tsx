import { useLayoutEffect, useRef } from "react";
import BeamProjectorProject from "@/projects/BeamProjectorProject";
import type { Project } from "@/types/project";
import useLoad from "@/hooks/useLoading";
import Loading from "../Loading";
import useControl from "@/hooks/useControl";

const BeamProjectorCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoElRef = useRef<HTMLVideoElement>(null);
  const { isLoading, progress, loadStart, loading, loadComplete } = useLoad();
  const { add, remove, removeGroup, clearAll } = useControl();

  useLayoutEffect(() => {
    const container = containerRef.current;
    const videoEl = videoElRef.current;
    if (!container || !videoEl) return;

    const canvasEl = document.createElement("canvas");
    canvasEl.className = "w-full h-full";
    canvasEl.id = String(Date.now());
    container.appendChild(canvasEl);

    const project: Project = new BeamProjectorProject({
      canvasEl,
      videoEl,
      controlUI: { add, remove, removeGroup, clearAll },
      loadManager: {
        onStart: loadStart,
        onProgress: loading,
        onLoad: loadComplete,
      },
    });
    if (project.loop) project.renderLoop();
    else project.render();

    return () => {
      project.dispose();
      container.removeChild(canvasEl);
    };
  }, [add, remove, removeGroup, clearAll, loadStart, loading, loadComplete]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {isLoading && <Loading progress={progress} helpText="Loading files..." />}
      <video ref={videoElRef} autoPlay muted loop className="hidden">
        <source src="/video/dreamy.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default BeamProjectorCanvas;
