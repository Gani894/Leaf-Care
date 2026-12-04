import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Info } from "lucide-react";
import { diseaseDatabase } from "@/data/diseaseDatabase";

const Diseases = () => {
  // Group diseases by plant type
  const diseasesByPlant = Object.entries(diseaseDatabase).reduce((acc, [key, info]) => {
    if (!acc[info.plant]) {
      acc[info.plant] = [];
    }
    acc[info.plant].push({ key, ...info });
    return acc;
  }, {} as Record<string, Array<{ key: string; name: string; plant: string; cause: string; cure: string }>>);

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
              <p className="text-xs text-muted-foreground">Plant Disease Database</p>
            </div>
          </div>
          <Link
            to="/"
            className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Supported Plant Diseases
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Our model can identify 38 different plant disease classes from the PlantVillage dataset,
            covering 14 plant species including healthy and diseased leaves
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">38</div>
            <div className="text-sm text-muted-foreground">Disease Classes</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-success mb-2">14</div>
            <div className="text-sm text-muted-foreground">Plant Species</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-accent mb-2">54K+</div>
            <div className="text-sm text-muted-foreground">Training Images</div>
          </Card>
        </div>

        {/* Disease List by Plant */}
        <div className="space-y-8">
          {Object.entries(diseasesByPlant)
            .sort(([plantA], [plantB]) => plantA.localeCompare(plantB))
            .map(([plant, diseases]) => (
              <div key={plant} className="space-y-4">
                <div className="flex items-center gap-3">
                  <Leaf className="w-6 h-6 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">{plant}</h3>
                  <Badge variant="secondary">{diseases.length} classes</Badge>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {diseases.map((disease) => {
                    const isHealthy = disease.name.toLowerCase().includes('healthy');
                    return (
                      <Card
                        key={disease.key}
                        className={`p-5 ${
                          isHealthy
                            ? 'border-success/30 bg-success/5'
                            : 'hover:shadow-lg transition-shadow'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-semibold text-foreground flex-1">
                            {disease.name}
                          </h4>
                          {isHealthy && (
                            <Badge className="bg-success text-success-foreground ml-2">
                              Healthy
                            </Badge>
                          )}
                        </div>
                        
                        {!isHealthy && (
                          <>
                            <div className="space-y-3">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <Info className="w-4 h-4 text-destructive" />
                                  <span className="text-xs font-medium text-muted-foreground uppercase">
                                    Cause
                                  </span>
                                </div>
                                <p className="text-sm text-foreground leading-relaxed">
                                  {disease.cause}
                                </p>
                              </div>
                              
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <Info className="w-4 h-4 text-success" />
                                  <span className="text-xs font-medium text-muted-foreground uppercase">
                                    Treatment
                                  </span>
                                </div>
                                <p className="text-sm text-foreground leading-relaxed">
                                  {disease.cure}
                                </p>
                              </div>
                            </div>
                          </>
                        )}
                        
                        {isHealthy && (
                          <p className="text-sm text-muted-foreground">
                            {disease.cure}
                          </p>
                        )}
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Based on PlantVillage Dataset • EfficientNetB4 Architecture</p>
        </div>
      </footer>
    </div>
  );
};

export default Diseases;
