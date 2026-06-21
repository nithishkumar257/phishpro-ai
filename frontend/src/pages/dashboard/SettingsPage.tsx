import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function SettingsPage() {
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@phishguard.ai");
  const [threshold, setThreshold] = useState("0.75");

  useEffect(() => {
    setName(localStorage.getItem("userName") || "Admin User");
    setEmail(localStorage.getItem("userEmail") || "admin@phishguard.ai");
    setThreshold(localStorage.getItem("detectionThreshold") || "0.75");
  }, []);

  const saveProfile = () => {
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    toast.success("Profile details saved successfully");
  };

  const saveThreshold = () => {
    localStorage.setItem("detectionThreshold", threshold);
    toast.success("Detection threshold updated");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your account preferences and detection sensitivity.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>Update your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Full Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Email Address</label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
          </div>
          <Button onClick={saveProfile}>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detection Thresholds</CardTitle>
          <CardDescription>Configure the strictness of the ML model.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Minimum Confidence Score for 'Phishing' label</label>
            <Input value={threshold} onChange={(e) => setThreshold(e.target.value)} type="number" step="0.01" min="0" max="1" />
          </div>
          <p className="text-sm text-muted-foreground">Lowering this will increase false positives but catch more potential threats. Values between 0.0 and 1.0.</p>
          <Button onClick={saveThreshold} variant="outline">Update Threshold</Button>
        </CardContent>
      </Card>
    </div>
  );
}
