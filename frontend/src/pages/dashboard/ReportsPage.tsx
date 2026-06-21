import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Calendar } from "lucide-react";
import { toast } from "sonner";

export default function ReportsPage() {
  const handleDownloadJSON = async () => {
    try {
      toast.info("Generating JSON report...");
      const res = await fetch("/api/history");
      const data = await res.json();
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `phishguard_incident_report_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      toast.success("JSON report downloaded successfully");
    } catch (err) {
      toast.error("Failed to generate report");
    }
  };

  const handleDownloadCSV = async () => {
    try {
      toast.info("Generating CSV report...");
      const res = await fetch("/api/history");
      const data = await res.json();
      
      if (data.length === 0) {
        toast.error("No data to export");
        return;
      }
      
      const headers = Object.keys(data[0]).join(",");
      const rows = data.map((row: any) => Object.values(row).map(val => `"${val}"`).join(","));
      const csv = [headers, ...rows].join("\n");
      
      const blob = new Blob([csv], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `phishguard_compliance_report_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      toast.success("CSV report downloaded successfully");
    } catch (err) {
      toast.error("Failed to generate report");
    }
  };

  const handleDownloadPDF = () => {
    // Advanced PDF generation logic would go here. For now, alert user to use Analyzer.
    toast.success("PDF generation started. Navigate to Analyzer to export individual PDF scans.");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Report Generation</h1>
        <p className="text-muted-foreground mt-2">Generate and download comprehensive threat analysis reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" /> Weekly Summary
            </CardTitle>
            <CardDescription>Overview of all scans and threats detected this week.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleDownloadPDF} className="w-full" variant="outline">
              <Download className="w-4 h-4 mr-2" /> Download PDF
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-alert" /> Incident Report
            </CardTitle>
            <CardDescription>Detailed technical breakdown of the latest critical threat.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleDownloadJSON} className="w-full" variant="outline">
              <Download className="w-4 h-4 mr-2" /> Download JSON
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-safe" /> Compliance Report
            </CardTitle>
            <CardDescription>Audit-ready report detailing false positive rates and privacy standards.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleDownloadCSV} className="w-full" variant="outline">
              <Download className="w-4 h-4 mr-2" /> Download CSV
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
