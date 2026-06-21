import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Link as LinkIcon, FileText, Globe } from "lucide-react";

const fallbackFeatures = [
  { id: "FEAT-001", type: "URL", name: "Domain Age", value: "14 days", risk: "High", description: "Recently registered domain (Mock)" },
  { id: "FEAT-002", type: "Header", name: "Return-Path Mismatch", value: "True", risk: "High", description: "From address does not match Return-Path (Mock)" },
  { id: "FEAT-003", type: "NLP", name: "Urgency Score", value: "0.92", risk: "Critical", description: "Language indicates immediate action required (Mock)" },
  { id: "FEAT-004", type: "Structure", name: "HTML to Text Ratio", value: "0.85", risk: "Low", description: "Normal HTML composition (Mock)" },
  { id: "FEAT-005", type: "URL", name: "Redirects", value: "3", risk: "Medium", description: "Multiple HTTP redirects in payload link (Mock)" },
];

export default function FeaturesPage() {
  const [features, setFeatures] = useState<any[]>(fallbackFeatures);
  const [summary, setSummary] = useState({ total: 142, suspiciousLinks: 12, spamRatio: "0.89", ipHops: 4 });

  useEffect(() => {
    const saved = localStorage.getItem("lastScanResult");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data && data.debug_features) {
          const raw = data.debug_features;
          
          let parsedFeatures = [];
          let idCounter = 1;
          for (const key in raw) {
            if (key.startsWith("_")) continue;
            let val = raw[key];
            let risk = "Low";
            if (val > 0 && typeof val === "number") {
              risk = val > 5 ? "Critical" : (val > 2 ? "Medium" : "Low");
            }
            if (key.includes("suspicious") && val > 0) risk = "High";
            
            parsedFeatures.push({
              id: `FEAT-${idCounter.toString().padStart(3, '0')}`,
              type: key.includes("urls") ? "URL" : "Text/NLP",
              name: key.replace(/_/g, " "),
              value: typeof val === 'object' ? JSON.stringify(val) : String(val),
              risk: val === 0 ? "Safe" : risk,
              description: `Extracted live vector from analysis`
            });
            idCounter++;
          }
          if (parsedFeatures.length > 0) setFeatures(parsedFeatures);
          
          setSummary({
            total: parsedFeatures.length > 0 ? parsedFeatures.length : 142,
            suspiciousLinks: raw['suspicious_domains'] || 0,
            spamRatio: (raw['urgent_keywords'] || 0) > 0 ? "High" : "Low",
            ipHops: raw['ip_based_urls'] || 0
          });
        }
      } catch(e) {
        console.error("Failed to parse last scan", e);
      }
    }
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Feature Extraction</h1>
        <p className="text-muted-foreground mt-2">Detailed breakdown of vectors extracted from the latest analyzed email payload.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-lg text-primary">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono">{summary.total}</p>
              <p className="text-sm text-muted-foreground">Total Features</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-destructive/20 rounded-lg text-destructive">
              <LinkIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono">{summary.suspiciousLinks}</p>
              <p className="text-sm text-muted-foreground">Suspicious Links</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-alert/20 rounded-lg text-alert">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono">{summary.spamRatio}</p>
              <p className="text-sm text-muted-foreground">Spam Word Ratio</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-safe/20 rounded-lg text-safe">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono">{summary.ipHops}</p>
              <p className="text-sm text-muted-foreground">IP Hops</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Extracted Vectors</CardTitle>
          <CardDescription>Raw feature data fed into the Random Forest classifier.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Feature Name</TableHead>
                <TableHead>Extracted Value</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {features.map((feature) => (
                <TableRow key={feature.id} className="border-border">
                  <TableCell className="font-mono text-xs">{feature.id}</TableCell>
                  <TableCell>{feature.type}</TableCell>
                  <TableCell className="font-medium">{feature.name}</TableCell>
                  <TableCell className="font-mono text-muted-foreground">{feature.value}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        feature.risk === "Critical" ? "border-destructive text-destructive" :
                        feature.risk === "High" ? "border-alert text-alert" :
                        feature.risk === "Medium" ? "border-alert/50 text-alert" :
                        feature.risk === "Low" ? "border-primary text-primary" :
                        "border-safe text-safe"
                      }
                    >
                      {feature.risk}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{feature.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
