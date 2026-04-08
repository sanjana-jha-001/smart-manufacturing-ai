import { useState } from "react";
import { useGenerateReport } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { FileText, Download, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ReportRequestType } from "@workspace/api-zod";
import { format } from "date-fns";

export default function ReportsPage() {
  const [type, setType] = useState<ReportRequestType>("summary");
  const generateReport = useGenerateReport();
  const { toast } = useToast();

  const handleGenerate = () => {
    generateReport.mutate(
      { data: { type } },
      {
        onSuccess: () => {
          toast({ title: "Report Generated", description: "Query execution completed." });
        },
        onError: () => {
          toast({ title: "Generation Failed", description: "Could not compile report data.", variant: "destructive" });
        }
      }
    );
  };

  const report = generateReport.data;

  return (
    <div className="space-y-6 max-w-5xl mx-auto w-full animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1 font-mono uppercase">Data Reports</h1>
        <p className="text-muted-foreground">Extract and compile analytical summaries.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50 h-fit">
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Query Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="font-mono text-xs">REPORT TYPE</Label>
              <Select value={type} onValueChange={(val) => setType(val as ReportRequestType)}>
                <SelectTrigger className="font-mono text-sm" data-testid="select-report-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary Overview</SelectItem>
                  <SelectItem value="detailed">Detailed Log</SelectItem>
                  <SelectItem value="defect-analysis">Defect Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button 
              className="w-full" 
              onClick={handleGenerate}
              disabled={generateReport.isPending}
              data-testid="button-generate-report"
            >
              {generateReport.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <FileText className="w-4 h-4 mr-2" />
              )}
              Execute Query
            </Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Output Buffer</CardTitle>
            {report && (
              <Button variant="outline" size="sm" className="h-8 text-xs font-mono">
                <Download className="w-3 h-3 mr-2" /> Export PDF
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {generateReport.isPending ? (
              <div className="h-[400px] flex items-center justify-center flex-col space-y-4 text-muted-foreground">
                <Loader2 className="w-8 h-8 animate-spin" />
                <p className="font-mono text-sm">Aggregating telemetry data...</p>
              </div>
            ) : report ? (
              <div className="space-y-6 font-mono text-sm bg-background/50 p-6 border border-border/50 rounded-md">
                <div className="border-b border-border/50 pb-4 space-y-2">
                  <h2 className="text-xl font-bold tracking-tight text-foreground">{report.title}</h2>
                  <div className="flex justify-between text-muted-foreground text-xs">
                    <span>ID: {report.id}</span>
                    <span>TS: {format(new Date(report.generatedAt), "yyyy-MM-dd HH:mm:ss")}</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground">{report.summary}</p>
                
                <div className="space-y-2 pt-4">
                  <p className="text-xs text-muted-foreground uppercase">Key Metrics</p>
                  <div className="grid grid-cols-2 gap-4">
                    {report.entries.map((entry, idx) => (
                      <div key={idx} className="bg-muted/30 p-3 rounded border border-border/30">
                        <p className="text-xs text-muted-foreground mb-1">{entry.metric}</p>
                        <p className="text-lg font-bold">{entry.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {report.message && (
                  <div className="mt-4 p-3 bg-primary/10 text-primary border border-primary/20 rounded">
                    <p className="font-medium text-xs uppercase mb-1">SYSTEM NOTE</p>
                    <p>{report.message}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-[400px] flex items-center justify-center text-muted-foreground/50 border border-dashed border-border/30 rounded-lg">
                <p className="font-mono text-sm">Ready for query execution</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
