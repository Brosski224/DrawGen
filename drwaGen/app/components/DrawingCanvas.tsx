import React, { useRef, useEffect } from "react";

interface DrawingCanvasProps {
  isDrawing: boolean;
  startDrawing: (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => void;
  draw: (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => void;
  stopDrawing: () => void;
  clearCanvas: () => void;
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

const DrawingCanvas: React.FC<DrawingCanvasProps> = ({
  isDrawing,
  startDrawing,
  draw,
  stopDrawing,
  clearCanvas,
  canvasRef,
}) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "white"; // Set background color
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [canvasRef]);

  return (
    <div className="relative bg-white dark:bg-slate-800 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex-1 min-h-0">
      <canvas
        ref={canvasRef}
        className={`w-full h-full rounded-lg ${isDrawing ? "cursor-crosshair" : "cursor-default"}`}
        style={{ backgroundColor: "white", display: "block" }}
        width={1920}
        height={1080}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
      <button onClick={clearCanvas} className="absolute bottom-6 left-6 z-10">
        Clear Canvas
      </button>
    </div>
  );
};

export default DrawingCanvas;