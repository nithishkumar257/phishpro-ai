import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ConfusionMatrixPage() {
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch("/api/metrics");
        const data = await res.json();
        setMetrics(data);
      } catch (err) {
        console.error("Failed to fetch metrics", err);
      }
    };
    fetchMetrics();
  }, []);

  if (!metrics) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading matrix data...</div>;

  // scikit-learn confusion matrix is [[TN, FP], [FN, TP]]
  const tn = metrics.confusion_matrix?.[0]?.[0] || 0;
  const fp = metrics.confusion_matrix?.[0]?.[1] || 0;
  const fn = metrics.confusion_matrix?.[1]?.[0] || 0;
  const tp = metrics.confusion_matrix?.[1]?.[1] || 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Confusion Matrix</h1>
        <p className="text-muted-foreground mt-2">Interactive visualization of model classification performance.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Validation Dataset Results</CardTitle>
          <CardDescription>Epoch 42 (n=10,000 samples)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-[auto_1fr_1fr] gap-4 text-center mt-4">
            <div className="flex items-center justify-center font-medium text-muted-foreground -rotate-90">
              Actual Class
            </div>
            <div className="space-y-4">
              <div className="font-medium text-muted-foreground">Predicted Phishing</div>
              <div className="p-8 bg-safe/20 border border-safe/50 rounded-xl flex flex-col justify-center transition-colors hover:bg-safe/30 cursor-pointer">
                <span className="text-sm text-safe font-medium">True Positive</span>
                <span className="text-4xl font-display font-bold text-safe mt-2">{tp.toLocaleString()}</span>
              </div>
              <div className="p-8 bg-alert/20 border border-alert/50 rounded-xl flex flex-col justify-center transition-colors hover:bg-alert/30 cursor-pointer">
                <span className="text-sm text-alert font-medium">False Negative</span>
                <span className="text-4xl font-display font-bold text-alert mt-2">{fn.toLocaleString()}</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="font-medium text-muted-foreground">Predicted Safe</div>
              <div className="p-8 bg-destructive/20 border border-destructive/50 rounded-xl flex flex-col justify-center transition-colors hover:bg-destructive/30 cursor-pointer">
                <span className="text-sm text-destructive font-medium">False Positive</span>
                <span className="text-4xl font-display font-bold text-destructive mt-2">{fp.toLocaleString()}</span>
              </div>
              <div className="p-8 bg-safe/20 border border-safe/50 rounded-xl flex flex-col justify-center transition-colors hover:bg-safe/30 cursor-pointer">
                <span className="text-sm text-safe font-medium">True Negative</span>
                <span className="text-4xl font-display font-bold text-safe mt-2">{tn.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[auto_1fr_1fr] gap-4 text-center mt-4 pl-12">
            <div />
            <div className="font-medium text-muted-foreground">Actual Phishing</div>
            <div className="font-medium text-muted-foreground">Actual Safe</div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Impact of False Positives</CardTitle>
            <CardDescription>Emails misclassified as phishing</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{fp} safe emails were incorrectly flagged. This usually happens with poorly formatted marketing emails or irregular DMARC configurations.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Impact of False Negatives</CardTitle>
            <CardDescription>Phishing emails that bypassed detection</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{fn} phishing emails evaded the model. These often involve highly sophisticated zero-day payloads or highly targeted spear-phishing.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
