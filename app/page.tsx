
"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Brush,
  Eraser,
  Trash2,
  Square,
  Circle,
  Triangle,
  Play,
  Download,
  Image,
  Video,
  Camera,
  CameraOff,
  MousePointer,
  Waves,
  Undo,
  Redo,
  Settings,
} from "lucide-react"

export default function DrawGenApp() {
  // ...state declarations...
  const [isRecording, setIsRecording] = useState(false)
  const [selectedColor, setSelectedColor] = useState("#3b82f6")
  const [brushSize, setBrushSize] = useState([5])
  const [selectedTool, setSelectedTool] = useState("brush")
  const [shapeDetection, setShapeDetection] = useState(false)
  const [isGeneratingAnimation, setIsGeneratingAnimation] = useState(false)
  const [drawingMode, setDrawingMode] = useState<"air" | "normal">("normal")
  const [hasDrawn, setHasDrawn] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)
  const [detectionSensitivity, setDetectionSensitivity] = useState([70])
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Auto-toggle camera with drawing mode
  useEffect(() => {
    if (drawingMode === "air" && !isRecording) {
      setIsRecording(true)
    } else if (drawingMode === "normal" && isRecording) {
      setIsRecording(false)
    }
  }, [drawingMode])

  const colors = [
    "#3b82f6",
    "#ef4444",
    "#22c55e",
    "#f59e0b",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
    "#84cc16",
    "#f97316",
    "#6366f1",
    "#000000",
    "#ffffff",
  ]

  useEffect(() => {
    const initCamera = async () => {
      try {
        console.log("Camera initialization placeholder")
      } catch (error) {
        console.error("Camera access error:", error)
      }
    }

    if (isRecording) {
      initCamera()
    }
  }, [isRecording])

  const handleStartRecording = () => {
    setIsRecording(!isRecording)
    console.log("Toggle recording:", !isRecording)
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
  if (drawingMode !== "normal") return
  setIsDrawing(true)
  setHasDrawn(true)
  const canvas = canvasRef.current
  if (!canvas) return

  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const rect = canvas.getBoundingClientRect()
  const scaleX = canvas.width / rect.width
  const scaleY = canvas.height / rect.height
  const x = ("touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left) * scaleX
  const y = ("touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top) * scaleY

  ctx.beginPath()
  ctx.moveTo(x, y)
  setCanUndo(true)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || drawingMode !== "normal") return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return


  const rect = canvas.getBoundingClientRect()
  const scaleX = canvas.width / rect.width
  const scaleY = canvas.height / rect.height
  const x = ("touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left) * scaleX
  const y = ("touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top) * scaleY

    ctx.lineWidth = brushSize[0]
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    if (selectedTool === "eraser") {
      ctx.globalCompositeOperation = "destination-out"
    } else {
      ctx.globalCompositeOperation = "source-over"
      ctx.strokeStyle = selectedColor
    }

    ctx.lineTo(x, y)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const handleClearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setCanUndo(false)
    setCanRedo(false)
    console.log("Canvas cleared")
  }

  const handleUndo = () => {
    console.log("Undo action")
    setCanRedo(true)
  }

  const handleRedo = () => {
    console.log("Redo action")
  }

  const handleGenerateAnimation = () => {
    setIsGeneratingAnimation(true)
    setTimeout(() => {
      setIsGeneratingAnimation(false)
      console.log("Animation generated")
    }, 3000)
  }

  const handleExport = (format: string) => {
    const canvas = canvasRef.current
    if (!canvas) return

    if (format === "png" || format === "jpeg") {
      const link = document.createElement("a")
      link.download = `drawing.${format}`
      link.href = canvas.toDataURL(`image/${format}`)
      link.click()
    } else {
      console.log("Export as:", format)
    }
  }

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex flex-col">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Draw Gen
        </h1>
        <p className="text-muted-foreground">Draw in mid-air with AI-powered shape detection and animation</p>
      </div>

      <div className="flex flex-1 min-h-0 min-w-0 overflow-hidden">
          {/* Left Sidebar - Drawing Tools & Shape Detection */}
          <div className="w-72 min-w-[18rem] max-w-xs space-y-4 h-full overflow-y-auto bg-white/80 dark:bg-slate-900/80 border-r border-slate-200 dark:border-slate-700 p-4">
            {/* Drawing Mode Toggle */}
            <Card className="p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <MousePointer className="w-4 h-4" />
                Drawing Mode
              </h3>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Waves className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">Air Drawing</span>
                </div>
                <Switch
                  checked={drawingMode === "normal"}
                  onCheckedChange={(checked) => setDrawingMode(checked ? "normal" : "air")}
                />
                <div className="flex items-center gap-2">
                  <MousePointer className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Normal</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                {drawingMode === "air"
                  ? "Draw using hand gestures in the air"
                  : "Draw directly on canvas with mouse/touch"}
              </p>
            </Card>

            {/* Drawing Tools */}
            <Card className="p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Brush className="w-4 h-4" />
                Drawing Tools
              </h3>

              {/* Color Picker */}
              <div className="mb-4">
                <label className="text-sm font-medium mb-2 block">Color</label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                        selectedColor === color ? "border-foreground shadow-lg" : "border-border"
                      }`}
                      style={{ backgroundColor: color }}
                      title={`Select ${color}`}
                    />
                  ))}
                </div>
              </div>

              {/* Brush Size */}
              <div className="mb-4">
                <label className="text-sm font-medium mb-2 block">Brush Size: {brushSize[0]}px</label>
                <Slider value={brushSize} onValueChange={setBrushSize} max={50} min={1} step={1} className="w-full" />
              </div>

              {/* Tool Selection */}
              <div className="flex gap-2 mb-3">
                <Button
                  variant={selectedTool === "brush" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTool("brush")}
                  title="Brush Tool"
                >
                  <Brush className="w-4 h-4" />
                </Button>
                <Button
                  variant={selectedTool === "eraser" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTool("eraser")}
                  title="Eraser Tool"
                >
                  <Eraser className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={handleClearCanvas} title="Clear Canvas">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Undo/Redo Controls */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleUndo}
                  disabled={!canUndo}
                  title="Undo"
                >
                  <Undo className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRedo}
                  disabled={!canRedo}
                  title="Redo"
                >
                  <Redo className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Shape Detection */}
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Shape Detection
                </h3>
                <Switch
                  checked={shapeDetection}
                  onCheckedChange={setShapeDetection}
                />
              </div>

              {shapeDetection && (
                <div className="space-y-4">
                  {/* Detection Sensitivity */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Sensitivity: {detectionSensitivity[0]}%
                    </label>
                    <Slider 
                      value={detectionSensitivity} 
                      onValueChange={setDetectionSensitivity} 
                      max={100} 
                      min={10} 
                      step={10} 
                      className="w-full" 
                    />
                  </div>

                  <Separator />

                  {/* Detected Shapes */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Detectable Shapes</label>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Circle className="w-3 h-3" />
                          <span>Circles</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">Auto</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Square className="w-3 h-3" />
                          <span>Rectangles</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">Auto</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Triangle className="w-3 h-3" />
                          <span>Triangles</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">Auto</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {!shapeDetection && (
                <p className="text-xs text-muted-foreground">
                  Enable shape detection to automatically recognize and perfect your drawn shapes
                </p>
              )}
            </Card>
          </div>

          {/* Center - Drawing Canvas */}
          <div className="flex-1 flex flex-col relative min-w-0 min-h-0">
            <Card className="flex-1 flex flex-col p-4 h-full">
              <div className="flex items-center justify-center gap-2 mb-4">
                <h3 className="font-semibold text-center">Drawing Canvas</h3>
                <Badge variant={drawingMode === "air" ? "default" : "secondary"} className="text-xs">
                  {drawingMode === "air" ? "Air Mode" : "Normal Mode"}
                </Badge>
                {shapeDetection && (
                  <Badge variant="outline" className="text-xs animate-pulse border-green-500 text-green-600">
                    Shape Detection ON
                  </Badge>
                )}
              </div>
              
              <div className="relative bg-white dark:bg-slate-800 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex-1 min-h-0">
                {/* Main Drawing Canvas */}
                <canvas
                  ref={canvasRef}
                  className={`w-full h-full rounded-lg ${drawingMode === "normal" ? "cursor-crosshair" : "cursor-default"}`}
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

                {/* Canvas Placeholder - Hide when drawing */}
                {!hasDrawn && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center text-slate-400">
                      {drawingMode === "air" ? (
                        <>
                          <Waves className="w-12 h-12 mx-auto mb-2 opacity-30" />
                          <p className="text-sm">Wave your hand to draw in the air</p>
                          {shapeDetection && (
                            <p className="text-xs mt-1 text-green-400">Shape detection active</p>
                          )}
                        </>
                      ) : (
                        <>
                          <MousePointer className="w-12 h-12 mx-auto mb-2 opacity-30" />
                          <p className="text-sm">Click and drag to draw</p>
                          {shapeDetection && (
                            <p className="text-xs mt-1 text-green-400">Shapes will be auto-corrected</p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="absolute bottom-6 left-6 z-10">
              
              </div>
            </Card>
          </div>

          {/* Right Sidebar - Camera View & Export */}
          <div className="w-72 min-w-[18rem] max-w-xs space-y-4 h-full overflow-y-auto bg-white/80 dark:bg-slate-900/80 border-l border-slate-200 dark:border-slate-700 p-4">
            {/* Camera View */}
            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Camera className="w-4 h-4" />
                  Camera
                </h3>
                {isRecording && (
                  <Badge variant="destructive" className="animate-pulse text-xs">
                    Recording
                  </Badge>
                )}
              </div>

              <div className="relative bg-slate-900 rounded-lg overflow-hidden aspect-video mb-3">
                {/* Video Feed */}
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />

                {/* Placeholder when not recording */}
                {!isRecording && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white/70">
                      <Camera className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-xs">Camera Off</p>
                    </div>
                  </div>
                )}
              </div>

              <Button
                onClick={handleStartRecording}
                variant={isRecording ? "destructive" : "default"}
                size="sm"
                className="w-full"
                disabled={drawingMode === "normal"}
              >
                {isRecording ? (
                  <>
                    <CameraOff className="w-4 h-4 mr-2" />
                    Stop Camera
                  </>
                ) : (
                  <>
                    <Camera className="w-4 h-4 mr-2" />
                    {drawingMode === "normal" ? "Camera Disabled" : "Start Camera"}
                  </>
                )}
              </Button>

              {drawingMode === "normal" && (
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  Switch to Air Mode to use camera
                </p>
              )}
            </Card>

            {/* Export Options */}
            <Card className="p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </h3>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground mb-3">Save your drawing as:</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => handleExport("png")}
                >
                  <Image className="w-4 h-4 mr-2" />
                  PNG Image
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => handleExport("jpeg")}
                >
                  <Image className="w-4 h-4 mr-2" />
                  JPEG Image
                </Button>
                <Separator />
                <p className="text-xs text-muted-foreground mb-2">Complete Imgae Using AI:</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => handleExport("gif")}
                  disabled={!isGeneratingAnimation && true}
                >
                  <Video className="w-4 h-4 mr-2" />
                  Generate Image
                </Button>
               
              </div>
            </Card>
          </div>
      </div>
    </div>
  )
}