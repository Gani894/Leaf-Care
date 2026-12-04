import { ArrowLeft, Download, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import jsPDF from "jspdf";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PredictionResult } from "@/pages/Index";
import SeverityGauge from "./SeverityGauge";

interface ResultsDisplayProps {
  uploadedImage: string | null;
  result: PredictionResult | null;
  isAnalyzing: boolean;
  onReset: () => void;
}

const ResultsDisplay = ({
  uploadedImage,
  result,
  isAnalyzing,
  onReset,
}: ResultsDisplayProps) => {
  const formatDiseaseName = (disease: string) => {
    if (!disease.includes("_")) {
      return disease;
    }
    // Remove underscores and capitalize each word
    return disease
      .split(/[\s_]+/)
      .filter(word => word.length > 0)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 70) return "text-destructive";
    if (severity >= 40) return "text-warning";
    return "text-success";
  };

  const getSeverityLabel = (severity: number) => {
    if (severity >= 70) return "High Severity";
    if (severity >= 40) return "Moderate";
    return "Low Severity";
  };

  const handleDownloadPDF = () => {
    if (!result) return;

    const doc = new jsPDF();
    const diseaseName = formatDiseaseName(result.predictions[0].disease);
    const confidence = (result.predictions[0].confidence * 100).toFixed(1);
    const severity = result.severity_percent;

    // Title
    doc.setFontSize(22);
    doc.setTextColor(34, 139, 34);
    doc.text("LeafCare Disease Report", 105, 20, { align: "center" });

    // Disease Name
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text("Detected Disease:", 20, 45);
    doc.setFontSize(14);
    doc.text(diseaseName, 20, 55);

    // Confidence
    doc.setFontSize(16);
    doc.text("Confidence Level:", 20, 75);
    doc.setFontSize(14);
    doc.text(`${confidence}%`, 20, 85);

    // Severity
    doc.setFontSize(16);
    doc.text("Severity Level:", 20, 105);
    doc.setFontSize(14);
    doc.text(`${severity}% - ${getSeverityLabel(severity)}`, 20, 115);

    // Cause
    doc.setFontSize(16);
    doc.text("Cause:", 20, 135);
    doc.setFontSize(12);
    const causeLines = doc.splitTextToSize(result.cause, 170);
    doc.text(causeLines, 20, 145);

    // Cure
    const cureY = 145 + causeLines.length * 7 + 15;
    doc.setFontSize(16);
    doc.text("Recommended Treatment:", 20, cureY);
    doc.setFontSize(12);
    const cureLines = doc.splitTextToSize(result.cure, 170);
    doc.text(cureLines, 20, cureY + 10);

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(128, 128, 128);
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, 105, 280, { align: "center" });

    doc.save(`LeafCare_Report_${diseaseName.replace(/\s+/g, "_")}.pdf`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <Button onClick={onReset} variant="ghost" className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Analyze Another
        </Button>
        {result && (
          <Button className="gap-2" onClick={handleDownloadPDF}>
            <Download className="w-4 h-4" />
            Download PDF Report
          </Button>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left: Image Preview & Grad-CAM */}
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="bg-muted/30 p-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    Analyzing Image...
                  </>
                ) : (
                  "Uploaded Image"
                )}
              </h3>
            </div>
            <div className="p-4">
              {uploadedImage && (
                <img
                  src={uploadedImage}
                  alt="Uploaded leaf"
                  className="w-full rounded-lg shadow-md"
                />
              )}
            </div>
          </Card>
        </div>

        {/* Right: Results */}
        <div className="space-y-4">
          {isAnalyzing ? (
            <Card className="p-8">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Processing image with EfficientNetB4 model...
                  </p>
                </div>
                <Progress value={65} className="w-full max-w-xs" />
              </div>
            </Card>
          ) : result ? (
            <>
              {/* Disease Detection */}
              <Card className="p-6">
                <h3 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                  {result.predictions[0].disease.toLowerCase().includes('healthy') ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-success" />
                      No Disease Detected
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-5 h-5 text-primary" />
                      Detected Disease
                    </>
                  )}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-foreground">
                      {formatDiseaseName(result.predictions[0].disease)}
                    </span>
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {(result.predictions[0].confidence * 100).toFixed(1)}%
                    </Badge>
                  </div>
                  <Progress
                    value={result.predictions[0].confidence * 100}
                    className="h-3"
                  />
                  <p className="text-xs text-muted-foreground">
                    Confidence Level
                  </p>
                </div>
              </Card>

              {/* Severity */}
              <SeverityGauge severity={result.severity_percent} />

              {/* Cause */}
              <Card className="p-6">
                <h3 className="font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  What Causes This?
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {result.cause}
                </p>
              </Card>

              {/* Cure */}
              <Card className="p-6 border-success/30 bg-success/5">
                <h3 className="font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  Recommended Treatment
                </h3>
                <p className="text-sm text-foreground leading-relaxed">
                  {result.cure}
                </p>
              </Card>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
