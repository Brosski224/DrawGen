// This file exports TypeScript types and interfaces used throughout the application.

export interface DrawingState {
  isDrawing: boolean;
  hasDrawn: boolean;
  selectedColor: string;
  brushSize: number;
  selectedTool: "brush" | "eraser";
}

export interface ExportFormat {
  format: "png" | "jpeg" | "gif";
}

export interface AIPopupProps {
  imageUrl: string;
  onClose: () => void;
}

export interface ShapeDetectionSettings {
  enabled: boolean;
  sensitivity: number;
}