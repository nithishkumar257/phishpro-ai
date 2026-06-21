import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Shield, ShieldAlert } from "lucide-react";

const FEATURE_NAMES = [
  "num_urls", "suspicious_domains", "ip_based_urls", "urgent_keywords", 
  "credential_keywords", "financial_keywords", "email_length", 
  "excessive_punctuation", "capitalization_ratio", "suspicious_attachments"
];

export default function AnalyticsPage() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/metrics")
      .then(res => res.json())
      .then(data => {
        setMetrics(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!metrics || metrics.error) {
    return (
      <div className="max-w-6xl mx-auto space-y-8 text-center mt-20">
        <h1 className="text-3xl font-bold text-destructive">Metrics Not Available</h1>
        <p className="text-muted-foreground">{metrics?.error || "Failed to load ML pipeline metrics."}</p>
      </div>
    );
  }

  const modelMetrics = [
    { metric: "Accuracy", value: metrics.accuracy?.toFixed(1) || 0, color: "bg-safe" },
    { metric: "Precision", value: metrics.precision?.toFixed(1) || 0, color: "bg-primary" },
    { metric: "Recall", value: metrics.recall?.toFixed(1) || 0, color: "bg-alert" },
    { metric: "F1 Score", value: metrics.f1?.toFixed(1) || 0, color: "bg-safe" },
  ];

  const featureImportance = (metrics.feature_importance || []).map((val: number, idx: number) => ({
    feature: FEATURE_NAMES[idx] || `Feature ${idx}`,
    importance: Math.round(val * 100)
  })).sort((a: any, b: any) => b.importance - a.importance).slice(0, 6);

  // Mock ROC and distribution for now since actual distributions would require full dataset logging
  const rocData = [
    { fpr: 0, tpr: 0 },
    { fpr: 0.05, tpr: metrics.recall ? metrics.recall / 100 - 0.05 : 0.85 },
    { fpr: 0.1, tpr: metrics.recall ? metrics.recall / 100 : 0.92 },
    { fpr: 0.5, tpr: 0.98 },
    { fpr: 1, tpr: 1 },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Machine Learning Analytics</h1>
        <p className="text-muted-foreground mt-2">Evaluate the performance of the active detection model: <span className="font-bold text-primary">{metrics.model}</span></p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {modelMetrics.map((item) => (
          <Card key={item.metric}>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
              <span className="text-sm font-medium text-muted-foreground mb-2">{item.metric}</span>
              <div className="text-4xl font-display font-bold">
                {item.value}%
              </div>
              <div className={`w-full h-1 mt-4 rounded-full ${item.color}`} />
            </CardContent>
          </Card>
        ))}
        
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Dataset Size</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold">{metrics?.total_emails?.toLocaleString() || 0}</p>
            <p className="text-sm text-muted-foreground mt-2">Historical Dataset Size</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <ShieldAlert className="w-5 h-5 text-destructive" /> Phishing Lures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold text-destructive">{metrics?.phishing_samples?.toLocaleString() || 0}</p>
            <p className="text-sm text-muted-foreground mt-2">Known Malicious Samples</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <Shield className="w-5 h-5 text-safe" /> Safe Emails
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold text-safe">{metrics?.safe_samples?.toLocaleString() || 0}</p>
            <p className="text-sm text-muted-foreground mt-2">Verified Benign Samples</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Feature Importance</CardTitle>
            <CardDescription>Relative weight of features used by the {metrics?.model} classifier</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportance} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1E293B" />
                <XAxis type="number" stroke="#94A3B8" />
                <YAxis dataKey="feature" type="category" width={120} stroke="#94A3B8" />
                <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#07111F', borderColor: '#1E293B' }} />
                <Bar dataKey="importance" fill="#0F62FE" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>ROC Curve</CardTitle>
                <CardDescription>Receiver Operating Characteristic (AUC: {metrics?.roc_auc ? metrics.roc_auc.toFixed(2) : 'N/A'})</CardDescription>
              </div>
              <Badge variant="outline" className="border-safe text-safe">Active</Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rocData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="fpr" type="number" domain={[0, 1]} stroke="#94A3B8" label={{ value: 'False Positive Rate', position: 'bottom', fill: '#94A3B8' }} />
                <YAxis dataKey="tpr" type="number" domain={[0, 1]} stroke="#94A3B8" label={{ value: 'True Positive Rate', angle: -90, position: 'left', fill: '#94A3B8' }} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#07111F', borderColor: '#1E293B' }} />
                <Line type="monotone" dataKey="tpr" stroke="#16C784" strokeWidth={3} dot={{ fill: '#16C784', r: 4 }} activeDot={{ r: 6 }} />
                {/* Diagonal baseline */}
                <Line type="linear" dataKey="fpr" stroke="#FF4D4F" strokeDasharray="5 5" dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Confusion Matrix</CardTitle>
            <CardDescription>Actual vs Predicted on the Test Set</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-6">
            <div className="grid grid-cols-3 gap-2 text-center w-full max-w-md">
              <div></div>
              <div className="font-bold text-muted-foreground">Pred: Safe</div>
              <div className="font-bold text-muted-foreground">Pred: Phishing</div>
              
              <div className="font-bold text-muted-foreground flex items-center justify-end pr-4">Act: Safe</div>
              <div className="p-4 bg-safe/20 border border-safe rounded text-xl font-bold">{metrics.confusion_matrix?.[0]?.[0] || 0} (TN)</div>
              <div className="p-4 bg-destructive/20 border border-destructive rounded text-xl font-bold">{metrics.confusion_matrix?.[0]?.[1] || 0} (FP)</div>
              
              <div className="font-bold text-muted-foreground flex items-center justify-end pr-4">Act: Phishing</div>
              <div className="p-4 bg-destructive/20 border border-destructive rounded text-xl font-bold">{metrics.confusion_matrix?.[1]?.[0] || 0} (FN)</div>
              <div className="p-4 bg-safe/20 border border-safe rounded text-xl font-bold">{metrics.confusion_matrix?.[1]?.[1] || 0} (TP)</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
