import { NavLink } from "react-router-dom";
import { ShieldAlert, LayoutDashboard, Search, BarChart3, Database, History, Settings, FileText, Info, Activity, FolderSearch, User, Lightbulb, Shield, HelpCircle, Mail, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "User Dashboard", href: "/dashboard", icon: User },
  { name: "Email Analyzer", href: "/analyzer", icon: Search },
  { name: "Threat Intel", href: "/intelligence", icon: ShieldAlert },
  { name: "ML Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Confusion Matrix", href: "/confusion-matrix", icon: Activity },
  { name: "Feature Extraction", href: "/features", icon: Database },
  { name: "Dataset Explorer", href: "/dataset", icon: FolderSearch },
  { name: "Scan History", href: "/history", icon: History },
  { name: "Security Insights", href: "/insights", icon: Lightbulb },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Admin Analytics", href: "/admin", icon: Shield },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Help & Docs", href: "/help", icon: HelpCircle },
  { name: "Contact", href: "/contact", icon: Mail },
  { name: "About", href: "/about", icon: Info },
];

interface SidebarProps {
  closeMobile?: () => void;
}

export default function Sidebar({ closeMobile }: SidebarProps) {
  return (
    <aside className="w-full h-full border-r border-border bg-card flex flex-col overflow-y-auto">
      <div className="p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-destructive" />
            PhishGuard
          </h1>
          <p className="text-xs text-muted-foreground mt-1">SOC Threat Detection</p>
        </div>
        {closeMobile && (
          <Button variant="ghost" size="icon" className="md:hidden" onClick={closeMobile}>
            <X className="w-5 h-5 text-muted-foreground" />
          </Button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2 pb-6">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            onClick={closeMobile}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )
            }
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border mt-auto">
        <div className="bg-secondary p-3 rounded-md text-xs">
          <div className="flex justify-between items-center mb-1">
            <span className="text-muted-foreground">System Status</span>
            <span className="text-safe font-medium">Online</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Active Model</span>
            <span className="text-foreground">v2.4.1</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
