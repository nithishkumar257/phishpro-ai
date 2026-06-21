import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";

export default function DatasetExplorerPage() {
  const [datasetStats, setDatasetStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/dataset/explorer");
        const data = await res.json();
        setDatasetStats(data);
      } catch (err) {
        console.error("Failed to fetch dataset stats", err);
      }
    };
    fetchStats();
  }, []);

  if (!datasetStats) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading dataset information...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Dataset Explorer</h1>
        <p className="text-muted-foreground mt-2">Explore the training and validation datasets used to build the detection models.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Training Set Statistics</CardTitle>
            <CardDescription>Current Active Model (v2.4.1)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-3 border-b border-border">
              <span className="text-muted-foreground">Total Emails</span>
              <span className="font-mono font-bold text-lg">{datasetStats?.total_emails?.toLocaleString() || 0}</span>
            </div>
            <div className="flex justify-between items-center p-3 border-b border-border">
              <span className="text-muted-foreground">Phishing Samples</span>
              <span className="font-mono font-bold text-lg text-destructive">{datasetStats?.phishing_samples?.toLocaleString() || 0}</span>
            </div>
            <div className="flex justify-between items-center p-3 border-b border-border">
              <span className="text-muted-foreground">Safe Samples</span>
              <span className="font-mono font-bold text-lg text-safe">{datasetStats?.safe_samples?.toLocaleString() || 0}</span>
            </div>
            <div className="flex justify-between items-center p-3">
              <span className="text-muted-foreground">Feature Dimensions</span>
              <span className="font-mono font-bold text-lg text-primary">{datasetStats.feature_dimensions}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Phishing Keywords</CardTitle>
            <CardDescription>Most frequent terms in malicious payloads</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={datasetStats.word_frequency} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1E293B" />
                <XAxis type="number" stroke="#94A3B8" />
                <YAxis dataKey="word" type="category" width={80} stroke="#94A3B8" />
                <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#07111F', borderColor: '#1E293B' }} />
                <Bar dataKey="count" fill="#FF4D4F" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
