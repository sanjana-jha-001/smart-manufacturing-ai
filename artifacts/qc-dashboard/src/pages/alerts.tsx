import { useGetAlerts, getGetAlertsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { format } from "date-fns";

export default function AlertsPage() {
  const { data: alertsData, isLoading } = useGetAlerts({}, { query: { queryKey: getGetAlertsQueryKey() } });

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'error': return <XCircle className="w-5 h-5 text-destructive" />;
      case 'success': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'info': default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'warning': return "default";
      case 'error': return "destructive";
      case 'success': return "outline";
      case 'info': default: return "secondary";
    }
  };
  
  const getBadgeClass = (type: string) => {
    switch (type) {
      case 'warning': return "bg-amber-500/20 text-amber-600 hover:bg-amber-500/30 border-amber-500/20";
      case 'success': return "bg-green-500/20 text-green-500 hover:bg-green-500/30 border-green-500/20";
      default: return "";
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto w-full animate-in fade-in duration-500 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1 font-mono uppercase">System Alerts</h1>
          <p className="text-muted-foreground">Global event stream and anomaly notifications.</p>
        </div>
        {alertsData?.unreadCount !== undefined && (
          <Badge variant="outline" className="font-mono text-sm px-3 py-1 bg-background">
            {alertsData.unreadCount} UNREAD
          </Badge>
        )}
      </div>

      <div className="flex-1 overflow-auto space-y-3 pr-2">
        {isLoading ? (
          <div className="h-40 flex items-center justify-center text-muted-foreground font-mono">
            <Loader2 className="w-6 h-6 animate-spin mr-3" />
            Syncing event stream...
          </div>
        ) : alertsData?.alerts.length === 0 ? (
          <div className="h-40 flex items-center justify-center text-muted-foreground/50 border border-dashed border-border/50 rounded-lg font-mono">
            Event stream empty
          </div>
        ) : (
          alertsData?.alerts.map((alert) => (
            <Card key={alert.id} className={`bg-card/50 backdrop-blur-sm border-border/50 transition-colors ${!alert.read ? 'border-l-4 border-l-primary' : ''}`}>
              <CardContent className="p-4 sm:p-6 flex gap-4">
                <div className="shrink-0 mt-1 bg-background/50 p-2 rounded-md border border-border/30 h-fit">
                  {getIcon(alert.type)}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`font-semibold tracking-tight ${!alert.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {alert.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Badge variant={getBadgeVariant(alert.type) as any} className={`font-mono uppercase text-[10px] ${getBadgeClass(alert.type)}`}>
                        {alert.type}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        {format(new Date(alert.timestamp), "HH:mm:ss.SSS")}
                      </span>
                    </div>
                  </div>
                  <p className={`text-sm ${!alert.read ? 'text-muted-foreground' : 'text-muted-foreground/70'} font-mono`}>
                    {alert.message}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
