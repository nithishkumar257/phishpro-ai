import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Search, ShieldAlert, CheckCircle, AlertTriangle, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import html2pdf from "html2pdf.js";

export default function AnalyzerPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [emailText, setEmailText] = useState("");
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [showReport, setShowReport] = useState(false);
  const [debugMode, setDebugMode] = useState(false);
  const [threshold, setThreshold] = useState(75.0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = localStorage.getItem("detectionThreshold");
    if (t) {
      setThreshold(parseFloat(t) * 100);
    }
  }, []);

  const handleAnalyze = async () => {
    if (!emailText.trim()) return;
    setIsScanning(true);
    setScanComplete(false);
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: emailText }),
      });
      const data = await response.json();
      setAnalysisResult(data);
      localStorage.setItem("lastScanResult", JSON.stringify(data));
    } catch (error) {
      console.error("Analysis failed:", error);
      toast.error("Failed to connect to the analysis engine");
    } finally {
      setIsScanning(false);
      setScanComplete(true);
    }
  };

  const handleClear = () => {
    setEmailText("");
    setIsScanning(false);
    setScanComplete(false);
    setAnalysisResult(null);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setIsScanning(true);
    setScanComplete(false);
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/analyze/upload", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Upload failed");
      }
      const data = await response.json();
      setAnalysisResult(data);
      localStorage.setItem("lastScanResult", JSON.stringify(data));
      toast.success(`Scanned ${file.name}`);
      setEmailText(`--- Results from uploaded file: ${file.name} ---`);
    } catch (error: any) {
      console.error("Upload failed:", error);
      toast.error(error.message || "Failed to process the uploaded file");
    } finally {
      setIsScanning(false);
      setScanComplete(true);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleViewReport = () => {
    setShowReport(true);
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById('report-content');
    if (!element) return;
    
    const opt = {
      margin: 1,
      filename: `phishguard_scan_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in' as const, format: 'letter' as const, orientation: 'portrait' as const }
    };
    
    toast.info("Generating PDF report...");
    html2pdf().set(opt).from(element).save().then(() => {
      toast.success("PDF Downloaded successfully");
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Email Threat Analyzer</h1>
        <p className="text-muted-foreground mt-2">Paste email headers and body content below to detect phishing indicators and malicious intent.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <textarea
              className="w-full min-h-[300px] md:min-h-[400px] p-6 bg-card border border-border rounded-xl font-mono text-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50"
              placeholder="Return-Path: <spoofed@paypal-secure-update.com>
Date: Thu, 18 Jun 2026 14:00:00 +0000
To: user@example.com
Subject: ACTION REQUIRED: Your account has been temporarily restricted

Dear Customer,
We detected unusual login activity. Please verify your identity immediately..."
              value={emailText}
              onChange={(e) => setEmailText(e.target.value)}
              disabled={isScanning}
            />
            {emailText && !isScanning && !scanComplete && (
              <button onClick={handleClear} className="absolute top-4 right-4 p-2 bg-secondary/80 hover:bg-secondary rounded-md text-muted-foreground">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={handleAnalyze} disabled={isScanning || !emailText.trim()} size="lg" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
              {isScanning ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                  Analyzing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4" /> Analyze Email
                </span>
              )}
            </Button>
            <input 
              type="file" 
              accept=".eml,.txt,.pdf" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
            />
            <Button onClick={handleUploadClick} size="lg" variant="outline" className="border-border hover:bg-secondary">
              <Upload className="w-4 h-4 mr-2" /> Upload File (.pdf, .eml)
            </Button>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-4">
          <AnimatePresence mode="wait">
            {!isScanning && !scanComplete && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-full border border-border bg-card/50 rounded-xl p-6 flex flex-col items-center justify-center text-center text-muted-foreground"
              >
                <FileText className="w-12 h-12 mb-4 opacity-20" />
                <p>Enter email content to begin analysis</p>
              </motion.div>
            )}

            {isScanning && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full border border-primary/30 bg-card rounded-xl p-6 flex flex-col items-center justify-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-primary/5 animate-pulse" />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                    <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <Search className="absolute inset-0 m-auto w-8 h-8 text-primary animate-pulse" />
                  </div>
                  <h3 className="font-display font-medium text-lg mb-2">Analyzing Vectors</h3>
                  <div className="space-y-2 text-sm text-muted-foreground font-mono w-full text-center">
                    <p className="animate-pulse">Checking domain reputation...</p>
                    <p className="animate-pulse delay-75">Extracting URL structures...</p>
                    <p className="animate-pulse delay-150">Running NLP classifiers...</p>
                  </div>
                </div>
              </motion.div>
            )}

            {scanComplete && analysisResult && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full border rounded-xl p-6 flex flex-col"
              >
                <div className={`p-4 rounded-xl flex items-start gap-4 mb-6 ${
                  analysisResult.confidence >= threshold ? 'bg-destructive/20 border border-destructive/50' : 
                  (analysisResult.confidence > (threshold - 15) ? 'bg-alert/20 border border-alert/50' : 'bg-safe/20 border border-safe/50')
                }`}>
                  {analysisResult.confidence >= threshold ? (
                    <ShieldAlert className="w-8 h-8 text-destructive mt-1" />
                  ) : analysisResult.confidence > (threshold - 15) ? (
                    <AlertTriangle className="w-8 h-8 text-alert mt-1" />
                  ) : (
                    <CheckCircle className="w-8 h-8 text-safe mt-1" />
                  )}
                  <div>
                    <h3 className={`text-xl font-bold ${
                      analysisResult.confidence >= threshold ? 'text-destructive' : 
                      (analysisResult.confidence > (threshold - 15) ? 'text-alert' : 'text-safe')
                    }`}>
                      {analysisResult.confidence >= threshold ? "Phishing Detected" : 
                        (analysisResult.confidence > (threshold - 15) ? "Suspicious Content" : "Safe Content")}
                    </h3>
                    <p className="text-sm font-mono opacity-80 mt-1">
                      Confidence: {analysisResult.confidence}%
                    </p>
                  </div>
                </div>

                <div className="space-y-4 flex-1">
                  {analysisResult.indicators.map((indicator: any, idx: number) => (
                    <div key={idx} className={`p-3 bg-background/50 rounded-lg border flex gap-3 ${
                      indicator.severity === 'high' ? 'border-destructive/20' : 
                      indicator.severity === 'medium' ? 'border-alert/20' : 'border-safe/20'
                    }`}>
                      {indicator.severity === 'safe' ? (
                        <CheckCircle className="w-5 h-5 text-safe shrink-0" />
                      ) : (
                        <AlertTriangle className={`w-5 h-5 shrink-0 ${indicator.severity === 'high' ? 'text-alert' : 'text-alert/70'}`} />
                      )}
                      <div>
                        <p className="text-sm font-medium">{indicator.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">{indicator.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button onClick={handleViewReport} className={`w-full mt-6 ${analysisResult.is_phishing ? 'bg-destructive hover:bg-destructive/90 text-destructive-foreground' : 'bg-safe hover:bg-safe/90 text-safe-foreground'}`}>
                  View Full Report
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {showReport && analysisResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="bg-card border border-border rounded-xl p-6 w-full max-w-2xl shadow-lg relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowReport(false)} className="absolute top-4 right-4 p-2 bg-secondary hover:bg-secondary/80 rounded-md">
              <X className="w-4 h-4" />
            </button>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6" /> Detailed Analysis Report
            </h2>
            <div id="report-content" className="space-y-4 p-2 bg-card text-foreground">
              <div className="p-4 bg-background rounded-lg border">
                <h3 className="font-semibold text-lg border-b pb-2 mb-2">Summary</h3>
                <p>Status: {analysisResult.is_phishing ? 'Malicious' : 'Clean'}</p>
                <p>Confidence: {analysisResult.confidence}%</p>
                <p>Indicators Found: {analysisResult.indicators.length}</p>
              </div>
              
              <div className="p-4 bg-background rounded-lg border">
                <h3 className="font-semibold text-lg border-b pb-2 mb-2">Detailed Indicators</h3>
                {analysisResult.indicators.map((ind: any, i: number) => (
                  <div key={i} className="mb-2 pb-2 border-b last:border-0 last:pb-0 last:mb-0">
                    <p className="font-medium">{ind.name}</p>
                    <p className="text-sm text-muted-foreground">{ind.description}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-background rounded-lg border">
                <h3 className="font-semibold text-lg border-b pb-2 mb-2">Raw Email Content</h3>
                <pre className="text-xs text-muted-foreground whitespace-pre-wrap overflow-x-auto max-h-40 p-2 bg-secondary rounded">
                  {emailText}
                </pre>
              </div>

              {analysisResult.is_phishing && (
                <div className="p-4 bg-alert/10 border-alert/20 rounded-lg border">
                  <h3 className="font-semibold text-lg text-alert border-b border-alert/20 pb-2 mb-2">Recommended Actions</h3>
                  <ul className="list-disc pl-5 text-sm space-y-1 text-alert">
                    <li>Do NOT click any links or download any attachments.</li>
                    <li>Do NOT reply to the sender.</li>
                    <li>Report the email to your IT Security Team immediately.</li>
                    <li>Delete the email from your inbox.</li>
                  </ul>
                </div>
              )}

              <div className="mt-4 border-t pt-4">
                <label className="flex items-center gap-2 cursor-pointer mb-4">
                  <input type="checkbox" checked={debugMode} onChange={(e) => setDebugMode(e.target.checked)} className="rounded border-input bg-background" />
                  <span className="text-sm font-medium text-muted-foreground">Enable Developer Debug Mode</span>
                </label>
                
                {debugMode && analysisResult.debug_features && (
                  <div className="p-4 bg-black/90 border border-primary/30 rounded-lg">
                    <h3 className="font-semibold text-primary border-b border-primary/30 pb-2 mb-2 flex items-center gap-2">
                      <Search className="w-4 h-4" /> ML Pipeline Debug Info
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-xs font-mono text-green-400">
                      <div>
                        <p className="text-muted-foreground mb-1">Model Used:</p>
                        <p>{analysisResult.debug_features._model}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Probabilities:</p>
                        <p>Safe: {analysisResult.debug_features._prob_safe}%</p>
                        <p>Phishing: {analysisResult.debug_features._prob_phishing}%</p>
                      </div>
                    </div>
                    <div className="mt-4 text-xs font-mono text-green-400">
                      <p className="text-muted-foreground mb-1">Extracted Feature Values:</p>
                      <pre className="whitespace-pre-wrap bg-black p-2 rounded overflow-x-auto">
                        {JSON.stringify(analysisResult.debug_features, (key, val) => {
                          if (key.startsWith('_')) return undefined;
                          return val;
                        }, 2)}
                      </pre>
                    </div>
                    <div className="mt-4 text-xs font-mono text-green-400">
                      <p className="text-muted-foreground mb-1">Raw Vector [X]:</p>
                      <p className="break-all">{JSON.stringify(analysisResult.debug_features._raw_vector)}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-6 flex justify-between items-center">
              <Button variant="outline" onClick={handleDownloadPDF} className="gap-2">
                <FileText className="w-4 h-4" /> Download PDF Report
              </Button>
              <Button onClick={() => setShowReport(false)}>Close Report</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
