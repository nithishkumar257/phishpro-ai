import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert, AlertTriangle, TrendingUp, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ThreatIntelligencePage() {
  const [intel, setIntel] = useState<any>(null);

  useEffect(() => {
    const fetchIntel = async () => {
      try {
        const res = await fetch("/api/threat-intel");
        const data = await res.json();
        setIntel(data);
      } catch (err) {
        console.error("Failed to fetch threat intel", err);
      }
    };
    fetchIntel();
  }, []);

  if (!intel) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading threat intelligence...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold flex items-center gap-3">
          <ShieldAlert className="text-destructive w-8 h-8" />
          Threat Intelligence
        </h1>
        <p className="text-muted-foreground mt-2">Global and localized phishing trends, techniques, and indicators of compromise (IOCs).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-destructive/5 border-destructive/20">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <TrendingUp className="w-5 h-5" /> Threat Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold text-destructive">{intel.threat_level}</p>
            <p className="text-sm text-muted-foreground mt-2">Dynamic threat level based on your recent scan activities.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-alert" /> Active Campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold">{intel.active_campaigns}</p>
            <p className="text-sm text-muted-foreground mt-2">Currently tracked global campaigns targeting your sector.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-primary" /> Blocked IOCs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold">{intel.blocked_iocs}</p>
            <p className="text-sm text-muted-foreground mt-2">Malicious domains and IPs blocked this week.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Threat Trends</CardTitle>
          <CardDescription>Emerging techniques detected by the PhishGuard network</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {intel.trends.map((trend: any) => (
            <div key={trend.id} className="flex flex-col md:flex-row gap-4 p-4 border border-border rounded-xl bg-card">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg">{trend.title}</h3>
                  <Badge variant="outline" className={trend.severity === "Critical" ? "text-destructive border-destructive" : "text-alert border-alert"}>{trend.severity}</Badge>
                </div>
                <p className="text-muted-foreground text-sm">{trend.description}</p>
              </div>
              <div className="text-sm text-muted-foreground whitespace-nowrap self-start md:self-center">
                {trend.date}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
