import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function HistoryPage() {
  const [scanHistory, setScanHistory] = useState<any[]>([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch("/api/history");
        const data = await res.json();
        setScanHistory(data);
      } catch (err) {
        console.error("Failed to fetch history:", err);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Scan History</h1>
        <p className="text-muted-foreground mt-2">Log of all previously analyzed emails and their detection outcomes.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div>
            <CardTitle>Recent Analyses</CardTitle>
            <CardDescription>Epoch 42 - Showing last 5 scans.</CardDescription>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search by ID or Subject..." className="pl-8 bg-background border-border" />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Scan ID</TableHead>
                <TableHead>Date / Time</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Sender</TableHead>
                <TableHead>Result</TableHead>
                <TableHead className="text-right">Confidence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scanHistory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No scans found. Analyze an email to see history here.
                  </TableCell>
                </TableRow>
              ) : (
                scanHistory.map((scan) => (
                <TableRow key={scan.id} className="border-border cursor-pointer hover:bg-secondary/50">
                  <TableCell className="font-mono text-xs text-primary">{scan.id}</TableCell>
                  <TableCell className="text-sm whitespace-nowrap text-muted-foreground">{scan.date}</TableCell>
                  <TableCell className="font-medium max-w-[200px] truncate">{scan.subject}</TableCell>
                  <TableCell className="text-muted-foreground max-w-[150px] truncate">{scan.sender}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        scan.result === "Phishing" ? "border-destructive text-destructive bg-destructive/10" :
                        scan.result === "Suspicious" ? "border-alert text-alert bg-alert/10" :
                        "border-safe text-safe bg-safe/10"
                      }
                    >
                      {scan.result}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono">{scan.confidence}</TableCell>
                </TableRow>
              ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
