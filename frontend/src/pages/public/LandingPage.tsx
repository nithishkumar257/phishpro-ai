import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-destructive/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.section 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
          }
        }}
        className="flex-1 flex flex-col items-center justify-center text-center px-4 relative z-10 py-20"
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 mb-8"
        >
          <ShieldCheck className="w-4 h-4" />
          <span className="text-sm font-medium">Next-Generation Threat Detection</span>
        </motion.div>

        <motion.h1
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-5xl md:text-7xl font-display font-bold max-w-4xl tracking-tight mb-6"
        >
          Stop Phishing Attacks Before They <span className="text-destructive">Strike</span>
        </motion.h1>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
        >
          PhishGuard AI uses advanced machine learning to analyze emails in real-time, detecting sophisticated social engineering, malicious URLs, and zero-day threats.
        </motion.p>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/analyzer">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              Analyze Email
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link to="/intelligence">
            <Button size="lg" variant="outline" className="border-border hover:bg-secondary backdrop-blur-md bg-background/50">
              View Threat Intel
            </Button>
          </Link>
        </motion.div>
      </motion.section>

      {/* Signature Threat Analysis Grid Animation preview */}
      <section className="w-full max-w-5xl mx-auto px-4 pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="rounded-xl border border-border bg-card/50 backdrop-blur-xl p-6 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
              <h3 className="font-mono text-sm tracking-widest text-muted-foreground uppercase">Live Scanning Engine</h3>
            </div>
            <div className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">Confidence: 98.4%</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-background border border-border flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">URL Analysis</span>
                <AlertTriangle className="w-4 h-4 text-alert" />
              </div>
              <p className="font-mono text-xs text-alert truncate">http://secure-login-update-paypal.com/auth</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-border flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Sender Reputation</span>
                <ShieldCheck className="w-4 h-4 text-destructive" />
              </div>
              <p className="font-mono text-xs text-destructive truncate">Domain mismatch detected</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-border flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">NLP Semantics</span>
                <Zap className="w-4 h-4 text-alert" />
              </div>
              <p className="font-mono text-xs text-alert truncate">High urgency keywords found</p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
