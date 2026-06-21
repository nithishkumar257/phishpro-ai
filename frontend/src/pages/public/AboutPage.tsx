import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Code, Cpu } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">About PhishGuard AI</h1>
        <p className="text-muted-foreground mt-2">Information about the platform and its underlying technology.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" /> Mission
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            PhishGuard AI aims to democratize advanced threat detection by providing an accessible, SOC-grade interface for analyzing suspicious emails. Our goal is to reduce the success rate of sophisticated social engineering attacks using state-of-the-art machine learning.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="w-5 h-5" /> Architecture
            </CardTitle>
            <CardDescription>Core Technologies</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>React + TypeScript Frontend</li>
              <li>Vite Build Tooling</li>
              <li>Tailwind CSS & Shadcn UI</li>
              <li>Framer Motion Animations</li>
              <li>Recharts Data Visualization</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5" /> Detection Engine
            </CardTitle>
            <CardDescription>Machine Learning Models</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Random Forest Classifier (Ensemble)</li>
              <li>Natural Language Processing (NLP)</li>
              <li>URL Reputation Heuristics</li>
              <li>Domain Age & SPF/DKIM Validation</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
