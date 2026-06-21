import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Contact & Feedback</h1>
        <p className="text-muted-foreground mt-2">Get in touch with the development team or report false positives.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-primary" /> Send us a message
          </CardTitle>
          <CardDescription>We typically respond within 24 hours.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Subject</label>
            <Input placeholder="e.g., Report False Positive" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Message</label>
            <textarea
              className="w-full h-32 p-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Describe your issue or feedback..."
            />
          </div>
          <Button onClick={() => toast.success("Feedback submitted. Thank you!")}>Submit Feedback</Button>
        </CardContent>
      </Card>
    </div>
  );
}
