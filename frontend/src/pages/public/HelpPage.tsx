import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, FileQuestion } from "lucide-react";

export default function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Help & Documentation</h1>
        <p className="text-muted-foreground mt-2">Learn how to use PhishGuard AI and interpret detection results.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" /> User Guide
            </CardTitle>
            <CardDescription>Step-by-step instructions.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-primary underline underline-offset-4 cursor-pointer">
              <li>How to submit an EML file</li>
              <li>Understanding the threat score</li>
              <li>Exporting PDF reports</li>
              <li>Managing API keys</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileQuestion className="w-5 h-5 text-primary" /> FAQ
            </CardTitle>
            <CardDescription>Frequently asked questions.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-primary underline underline-offset-4 cursor-pointer">
              <li>What is a False Positive?</li>
              <li>How often is the ML model updated?</li>
              <li>Is my scanned email data stored?</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
