import { useRef, useState } from "react";
import { Upload, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

interface ImageUploadProps {
  onImageUpload: (file: File) => void;
}

const ImageUpload = ({ onImageUpload }: ImageUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const validateAndUpload = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image size must be less than 10MB");
      return;
    }
    onImageUpload(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndUpload(file);
    }
    e.target.value = "";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndUpload(file);
    }
  };

  return (
    <Card
      className={`p-8 md:p-12 border-2 border-dashed transition-all duration-300 ${
        isDragging
          ? "border-primary bg-primary/5 scale-[1.02]"
          : "border-border hover:border-primary/50"
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center shadow-lg">
          <Upload className="w-10 h-10 text-primary-foreground" />
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-2">
            Upload Plant Leaf Image
          </h3>
          <p className="text-muted-foreground max-w-md">
            Drag and drop your image here, or click the buttons below to upload or take a photo
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
          <Button
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 h-12"
            size="lg"
          >
            <Upload className="w-5 h-5 mr-2" />
            Choose File
          </Button>

          <Button
            onClick={() => cameraInputRef.current?.click()}
            variant="secondary"
            className="flex-1 h-12"
            size="lg"
          >
            <Camera className="w-5 h-5 mr-2" />
            Take Photo
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          Supported formats: JPG, PNG, WEBP • Max size: 10MB
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </Card>
  );
};

export default ImageUpload;
