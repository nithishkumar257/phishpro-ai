import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, ShieldCheck, Mail, AlertTriangle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";

export default function UserDashboardPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/dashboard/stats");
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading dashboard...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">User Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome back. Here is your scanning activity and system status.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-lg text-primary">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono">{stats.total_scans}</p>
              <p className="text-sm text-muted-foreground">Total Scans</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-destructive/20 rounded-lg text-destructive">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono">{stats.threats_found}</p>
              <p className="text-sm text-muted-foreground">Threats Found</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-safe/20 rounded-lg text-safe">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono">{stats.avg_confidence}%</p>
              <p className="text-sm text-muted-foreground">Avg Confidence</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-alert/20 rounded-lg text-alert">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono">{stats.avg_latency}</p>
              <p className="text-sm text-muted-foreground">Avg Latency</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Activity</CardTitle>
          <CardDescription>Volume of emails scanned versus threats detected over the last 7 days.</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stats.weekly_activity} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="day" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <RechartsTooltip contentStyle={{ backgroundColor: '#07111F', borderColor: '#1E293B' }} />
              <Line type="monotone" dataKey="scans" stroke="#0F62FE" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Total Scans" />
              <Line type="monotone" dataKey="threats" stroke="#FF4D4F" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Threats Detected" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
