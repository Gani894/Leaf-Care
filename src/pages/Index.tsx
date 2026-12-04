import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, AlertCircle } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";
import ResultsDisplay from "@/components/ResultsDisplay";
import { supabase } from "@/integrations/supabase/client";
import { getDiseaseInfo } from "@/data/diseaseDatabase";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export interface PredictionResult {
  predictions: Array<{
    disease: string;
    confidence: number;
  }>;
  severity_percent: number;
  cause: string;
  cure: string;
  gradcam_url?: string;
  pdf_url?: string;
}

const Index = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (uploadedImage) {
        URL.revokeObjectURL(uploadedImage);
      }
    };
  }, [uploadedImage]);

  const handleImageUpload = async (imageFile: File) => {
    console.log("🟢 Image upload started:", imageFile.name);
    const imageUrl = URL.createObjectURL(imageFile);
    
    setUploadedImage(imageUrl);
    setIsAnalyzing(true);
    setResult(null);
    setErrorMessage(null);

    try {
      // Convert image to base64
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(imageFile);
      });
      const base64Image = await base64Promise;

      console.log("🟢 Calling AI prediction API...");

      // Call edge function
      const { data, error } = await supabase.functions.invoke('predict-disease', {
        body: { image: base64Image }
      });

      if (error) {
        console.error("Edge function error:", error);
        let detailedMessage = error.message || 'Failed to analyze image';
        const errorContext = (error as { context?: Response }).context;
        if (errorContext && typeof errorContext.json === 'function') {
          try {
            const body = await errorContext.clone().json();
            detailedMessage = body.message || body.error || detailedMessage;
          } catch {
            // Fall back to default error message when response body is not JSON
          }
        }
        throw new Error(detailedMessage);
      }

      if (data?.error) {
        // Show a more user-friendly message for invalid images
        const message = data.message || data.error;
        throw new Error(message);
      }

      console.log("🟢 AI Response:", data);

      // Get disease info from database
      const diseaseInfo = getDiseaseInfo(data.disease);

      const predictionResult: PredictionResult = {
        predictions: [
          { disease: diseaseInfo?.name || data.disease, confidence: data.confidence }
        ],
        severity_percent: data.severity_percent,
        cause: diseaseInfo?.cause || 'Unable to determine cause.',
        cure: diseaseInfo?.cure || 'Consult a plant pathologist for treatment recommendations.',
      };

      setResult(predictionResult);
      console.log("🟢 Analysis complete!", predictionResult);

    } catch (error) {
      console.error("Analysis error:", error);
      let message = 'Analysis failed. Please try again.';
      
      // Try to extract the message from the error
      if (error instanceof Error) {
        const errMsg = error.message;
        // Check if it's a JSON error response
        const jsonMatch = errMsg.match(/\{.*\}/);
        if (jsonMatch) {
          try {
            const parsed = JSON.parse(jsonMatch[0]);
            message = parsed.message || parsed.error || errMsg;
          } catch {
            message = errMsg;
          }
        } else {
          message = errMsg;
        }
      }
      
      // Set error message for alert display
      setErrorMessage(message);
      setUploadedImage(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setUploadedImage(null);
    setResult(null);
    setIsAnalyzing(false);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-success flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">LeafCare</h1>
              <p className="text-xs text-muted-foreground">Plant Disease Diagnostics</p>
            </div>
          </div>
          <Link
            to="/diseases"
            className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
          >
            View All Diseases
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {!uploadedImage && !isAnalyzing && !result && (
          <div className="text-center mb-8 animate-in fade-in duration-700">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Detect Plant Diseases Instantly
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Upload a photo of your plant leaf to get instant plant disease detection, severity analysis, and treatment recommendations
            </p>
          </div>
        )}

        {errorMessage && (
          <Alert variant="destructive" className="mb-6 animate-in fade-in slide-in-from-top-2 duration-300">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Invalid Image</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}

        {!uploadedImage && !isAnalyzing && !result ? (
          <ImageUpload onImageUpload={handleImageUpload} />
        ) : (
          <ResultsDisplay
            uploadedImage={uploadedImage}
            result={result}
            isAnalyzing={isAnalyzing}
            onReset={handleReset}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Powered by EfficientNetB4 • 38 Plant Disease Classes • PlantVillage Dataset</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
