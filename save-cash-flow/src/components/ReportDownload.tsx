import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Download, Mail } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface ReportDownloadProps {
  scenarioId?: string;
}

export function ReportDownload({ scenarioId }: ReportDownloadProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!email || !email.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // Save email lead
      const { error: leadError } = await supabase.from('email_leads').insert({
        email,
        scenario_id: scenarioId || null,
      });

      if (leadError) throw leadError;

      // Generate report
      const { data, error } = await supabase.functions.invoke('generate-report', {
        body: { email, scenario_id: scenarioId },
      });

      if (error) throw error;

      // Create downloadable HTML
      const blob = new Blob([data.html], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'roi-report.html';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast({
        title: "Report Ready!",
        description: "Your ROI report has been downloaded",
      });

      setEmail("");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to generate report",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-lg bg-primary/10">
          <Download className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">Download Full Report</h2>
          <p className="text-sm text-muted-foreground">Get a detailed PDF analysis</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="email" className="text-sm font-medium text-foreground flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2"
          />
        </div>

        <Button
          onClick={handleDownload}
          disabled={loading}
          className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
        >
          {loading ? "Generating..." : "Generate & Download Report"}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          We'll email you a copy and occasional automation tips
        </p>
      </div>
    </Card>
  );
}
