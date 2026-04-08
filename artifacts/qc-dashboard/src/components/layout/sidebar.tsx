import {
  Activity,
  AlertTriangle,
  Camera,
  FileText,
  MessageSquare,
  Package,
  Settings,
  LayoutDashboard,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { useHealthCheck } from "@workspace/api-client-react";

export function Sidebar() {
  const [location] = useLocation();
  const { data: health } = useHealthCheck();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/upload", label: "Inspection", icon: Camera },
    { href: "/batch", label: "Batches", icon: Package },
    { href: "/reports", label: "Reports", icon: FileText },
    { href: "/chat", label: "AI Assist", icon: MessageSquare },
    { href: "/alerts", label: "Alerts", icon: AlertTriangle },
  ];

  return (
    <aside className="w-64 border-r border-border bg-sidebar text-sidebar-foreground flex flex-col h-full sticky top-0 shrink-0 shadow-lg z-10">
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border bg-sidebar gap-3 shrink-0">
        <Activity className="w-6 h-6 text-sidebar-primary" />
        <span className="font-mono font-bold tracking-tight text-lg">QC_SYS_v2.0</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1.5">
        <div className="text-xs font-mono font-medium text-sidebar-foreground/50 px-3 mb-2 tracking-wider">
          CORE MODULES
        </div>
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 group ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium shadow-sm"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
              data-testid={`link-sidebar-${item.label.toLowerCase()}`}
            >
              <item.icon className={`w-4 h-4 ${isActive ? "" : "text-sidebar-foreground/60 group-hover:text-sidebar-accent-foreground"}`} />
              <span className="text-sm font-sans">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border shrink-0">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-sidebar-foreground/60 flex items-center gap-2">
            <Settings className="w-3 h-3" /> System
          </span>
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full animate-pulse ${
                health?.status === "ok" ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" : "bg-destructive shadow-[0_0_8px_rgba(249,115,22,0.8)]"
              }`}
            />
            <span className="text-sidebar-foreground/80">{health?.status === "ok" ? "ONLINE" : "ERROR"}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
