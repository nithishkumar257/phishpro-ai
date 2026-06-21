import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Server, HardDrive } from "lucide-react";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/admin/stats");
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch admin stats", err);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading admin analytics...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Admin Analytics</h1>
        <p className="text-muted-foreground mt-2">System performance, tenant usage, and resource allocation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" /> Active Tenants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold">{stats?.active_tenants || 0}</p>
            <p className="text-sm text-muted-foreground mt-2">Currently Active Users</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              API Utilization
            </CardTitle>
            <Server className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold">{stats?.api_requests ? stats.api_requests.toLocaleString() : "0"}</p>
            <p className="text-sm text-muted-foreground mt-2">Lifetime Analysis Requests</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Storage Metrics
            </CardTitle>
            <HardDrive className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-display font-bold">{stats?.db_storage || "0 KB"}</p>
            <p className="text-sm text-muted-foreground mt-2">Total Database Size</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
