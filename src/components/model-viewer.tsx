"use client"; // Required for Next.js App Router

import React, { useEffect } from "react";

interface ModelViewerProps {
  src: string;
  alt?: string;
}

const ModelViewer: React.FC<ModelViewerProps> = ({ src, alt }) => {
  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  return (
    <model-viewer
      src={src}
      alt={alt || "3D Model"}
      environment-image="neutral"
      shadow-intensity="1"
      autoplay
      ar
      ar-modes="webxr scene-viewer quick-look"
      camera-controls
      auto-rotate
      interaction-prompt-threshold="1500"
      enable-pan
      style={{ width: "100%", height: "500px" }}
    ></model-viewer>
  );
};

export default ModelViewer;
