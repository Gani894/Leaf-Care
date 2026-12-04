import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity } from "lucide-react";

interface SeverityGaugeProps {
  severity: number;
}

const SeverityGauge = ({ severity }: SeverityGaugeProps) => {
  const getSeverityColor = (sev: number) => {
    if (sev >= 70) return "hsl(var(--destructive))";
    if (sev >= 40) return "hsl(var(--warning))";
    return "hsl(var(--success))";
  };

  const getSeverityBadgeVariant = (sev: number): "default" | "secondary" | "destructive" => {
    if (sev >= 70) return "destructive";
    if (sev >= 40) return "default";
    return "secondary";
  };

  const getSeverityLabel = (sev: number) => {
    if (sev >= 70) return "High Severity";
    if (sev >= 40) return "Moderate";
    return "Low Severity";
  };

  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (severity / 100) * circumference;

  return (
    <Card className="p-6">
      <h3 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
        <Activity className="w-5 h-5 text-primary" />
        Severity Analysis
      </h3>
      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48">
          <svg className="transform -rotate-90 w-48 h-48">
            {/* Background circle */}
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="hsl(var(--muted))"
              strokeWidth="12"
              fill="none"
            />
            {/* Progress circle */}
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke={getSeverityColor(severity)}
              strokeWidth="12"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold" style={{ color: getSeverityColor(severity) }}>
              {severity}%
            </span>
            <Badge variant={getSeverityBadgeVariant(severity)} className="mt-2">
              {getSeverityLabel(severity)}
            </Badge>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-4 text-center max-w-xs">
          Severity level Calculated using original Leaf Vs Lesion Leaf
        </p>
      </div>
    </Card>
  );
};

export default SeverityGauge;
