import React from 'react';
import { Button } from "@/components/ui/button";
import { Image, Video } from "lucide-react";

interface ExportOptionsProps {
  handleExport: (format: string) => void;
  isGeneratingAnimation: boolean;
  onGenerateAIImage: () => void;
}

const ExportOptions: React.FC<ExportOptionsProps> = ({ handleExport, isGeneratingAnimation, onGenerateAIImage }) => {
  return (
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
      <p className="text-xs text-muted-foreground mb-2">Complete Image Using AI:</p>
      <Button
        variant="outline"
        size="sm"
        className="w-full justify-start"
        onClick={onGenerateAIImage}
        disabled={isGeneratingAnimation}
      >
        <Video className="w-4 h-4 mr-2" />
        Generate Image
      </Button>
    </div>
  );
};

export default ExportOptions;