import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, AlertTriangle, ShieldCheck } from "lucide-react";

export default function InsightsPage() {
  const [insights, setInsights] = useState<any[]>([]);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await fetch("/api/insights");
        const data = await res.json();
        setInsights(data);
      } catch (err) {
        console.error("Failed to fetch insights", err);
      }
    };
    fetchInsights();
  }, []);

  if (insights.length === 0) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading security insights...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Security Insights</h1>
        <p className="text-muted-foreground mt-2">Actionable recommendations based on your scanning patterns.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((insight) => (
          <Card key={insight.id} className={
            insight.type === 'alert' ? 'border-destructive/50' : 
            insight.type === 'warning' ? 'border-alert/50' : 'border-safe/50'
          }>
            <CardHeader>
              <CardTitle className={`flex items-center gap-2 ${
                insight.type === 'alert' ? 'text-destructive' : 
                insight.type === 'warning' ? 'text-alert' : 'text-safe'
              }`}>
                {insight.type === 'alert' ? <AlertTriangle className="w-5 h-5" /> : 
                 insight.type === 'warning' ? <Lightbulb className="w-5 h-5" /> : 
                 <ShieldCheck className="w-5 h-5" />} 
                {insight.title}
              </CardTitle>
              <CardDescription>{insight.priority} Priority Recommendation</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{insight.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
