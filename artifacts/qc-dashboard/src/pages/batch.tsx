import { useState } from "react";
import { useGetBatches, useCreateBatch, getGetBatchesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export default function BatchPage() {
  const { data: batchData, isLoading } = useGetBatches({}, { query: { queryKey: getGetBatchesQueryKey() } });
  const createBatch = useCreateBatch();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [items, setItems] = useState("1000");
  const [line, setLine] = useState("Line-A1");

  const handleCreate = () => {
    createBatch.mutate(
      { data: { numberOfItems: parseInt(items, 10), productLine: line } },
      {
        onSuccess: () => {
          toast({ title: "Batch Created", description: "New production batch initialized." });
          queryClient.invalidateQueries({ queryKey: getGetBatchesQueryKey() });
          setIsDialogOpen(false);
        },
        onError: () => {
          toast({ title: "Error", description: "Failed to initialize batch.", variant: "destructive" });
        }
      }
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1 font-mono uppercase">Batch Tracking</h1>
          <p className="text-muted-foreground">Monitor and control production runs.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-new-batch">
              <Plus className="w-4 h-4 mr-2" />
              Initialize Batch
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-mono uppercase">New Production Batch</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="items">Target Quantity</Label>
                <Input 
                  id="items" 
                  type="number" 
                  value={items} 
                  onChange={(e) => setItems(e.target.value)} 
                  className="font-mono"
                  data-testid="input-batch-items"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="line">Product Line</Label>
                <Input 
                  id="line" 
                  value={line} 
                  onChange={(e) => setLine(e.target.value)} 
                  className="font-mono"
                  data-testid="input-batch-line"
                />
              </div>
              <Button 
                className="w-full mt-4" 
                onClick={handleCreate} 
                disabled={createBatch.isPending}
                data-testid="button-submit-batch"
              >
                {createBatch.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Confirm Initialization
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="flex-1 flex flex-col min-h-0 bg-card/50 backdrop-blur-sm border-border/50">
        <CardContent className="p-0 flex-1 overflow-auto">
          <Table>
            <TableHeader className="bg-muted/50 sticky top-0 z-10">
              <TableRow>
                <TableHead className="font-mono text-xs">BATCH ID</TableHead>
                <TableHead className="font-mono text-xs">STATUS</TableHead>
                <TableHead className="font-mono text-xs text-right">QUANTITY</TableHead>
                <TableHead className="font-mono text-xs text-right">DEFECTS</TableHead>
                <TableHead className="font-mono text-xs text-right">YIELD</TableHead>
                <TableHead className="font-mono text-xs text-right">TIMESTAMP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground font-mono">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2" />
                    Retrieving telemetry...
                  </TableCell>
                </TableRow>
              ) : batchData?.batches.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground font-mono">
                    No production batches found.
                  </TableCell>
                </TableRow>
              ) : (
                batchData?.batches.map((batch) => (
                  <TableRow key={batch.id} className="font-mono text-sm hover:bg-muted/30">
                    <TableCell className="font-medium">{batch.batchId}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={batch.status === "completed" ? "default" : batch.status === "failed" ? "destructive" : "secondary"}
                        className={batch.status === "completed" ? "bg-green-500/20 text-green-500 hover:bg-green-500/30 border-green-500/20" : ""}
                      >
                        {batch.status.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{batch.numberOfItems.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-destructive">{batch.defects}</TableCell>
                    <TableCell className="text-right">
                      <span className={batch.passRate > 0.95 ? "text-green-500" : "text-amber-500"}>
                        {(batch.passRate * 100).toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {format(new Date(batch.createdAt), "MMM d, HH:mm:ss")}
                    </TableCell>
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
