import { useState } from "react";
import { useUploadImage } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();
  
  const uploadImage = useUploadImage();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      const objectUrl = URL.createObjectURL(selected);
      setPreview(objectUrl);
    }
  };

  const handleUpload = () => {
    if (!file) return;

    uploadImage.mutate(
      { data: { filename: file.name } },
      {
        onSuccess: () => {
          toast({
            title: "Inspection Complete",
            description: "Image processed successfully.",
          });
        },
        onError: () => {
          toast({
            title: "Inspection Failed",
            description: "An error occurred during analysis.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const result = uploadImage.data;

  return (
    <div className="space-y-6 max-w-4xl mx-auto w-full animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1 font-mono uppercase">Optical Inspection</h1>
        <p className="text-muted-foreground">Upload visual data for AI-assisted defect detection.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Input Source</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center space-y-4">
              {preview ? (
                <div className="relative w-full aspect-video rounded-md overflow-hidden bg-black/5">
                  <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                </div>
              ) : (
                <div className="h-40 flex flex-col items-center justify-center space-y-4">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <UploadCloud className="h-8 w-8 text-primary" />
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="font-medium">Click to upload or drag and drop</p>
                    <p className="text-muted-foreground">PNG, JPG or WEBP (max. 10MB)</p>
                  </div>
                </div>
              )}
              
              <div className="flex w-full gap-2">
                <Button 
                  variant={preview ? "outline" : "default"}
                  className="w-full relative overflow-hidden"
                  data-testid="button-select-file"
                >
                  {preview ? "Change Image" : "Select Image"}
                  <input
                    type="file"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    accept="image/*"
                    onChange={handleFileChange}
                    data-testid="input-file"
                  />
                </Button>
                
                {preview && (
                  <Button 
                    className="w-full" 
                    onClick={handleUpload}
                    disabled={uploadImage.isPending}
                    data-testid="button-analyze"
                  >
                    {uploadImage.isPending ? "Analyzing..." : "Analyze Image"}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Analysis Result</CardTitle>
          </CardHeader>
          <CardContent>
            {uploadImage.isPending ? (
              <div className="h-[250px] flex items-center justify-center flex-col space-y-4 text-muted-foreground">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="font-mono text-sm animate-pulse">Running neural networks...</p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-border/50">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground font-mono">STATUS</p>
                    <div className="flex items-center gap-2">
                      {result.status === "pass" ? (
                        <CheckCircle2 className="h-6 w-6 text-green-500" />
                      ) : result.status === "fail" ? (
                        <XCircle className="h-6 w-6 text-destructive" />
                      ) : (
                        <AlertCircle className="h-6 w-6 text-amber-500" />
                      )}
                      <span className={`text-2xl font-bold uppercase font-mono ${
                        result.status === "pass" ? "text-green-500" : 
                        result.status === "fail" ? "text-destructive" : "text-amber-500"
                      }`}>
                        {result.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right space-y-1">
                    <p className="text-sm font-medium text-muted-foreground font-mono">CONFIDENCE</p>
                    <p className="text-2xl font-bold font-mono">{(result.confidence * 100).toFixed(1)}%</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground font-mono">DIAGNOSTIC MESSAGE</p>
                  <p className="text-sm border border-border/50 bg-background/50 p-3 rounded-md font-mono">
                    {result.message}
                  </p>
                </div>
                
                {result.defectsFound && result.defectsFound.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground font-mono">DETECTED ANOMALIES</p>
                    <div className="flex flex-wrap gap-2">
                      {result.defectsFound.map((defect, i) => (
                        <Badge key={i} variant="destructive" className="font-mono">
                          {defect}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-muted-foreground/50 border border-dashed border-border/30 rounded-lg">
                <p className="font-mono text-sm">Awaiting input data</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
