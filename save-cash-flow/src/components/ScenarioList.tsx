import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, FileText } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Scenario {
  id: string;
  scenario_name: string;
  monthly_savings: number;
  roi_percentage: number;
  payback_months: number;
  created_at: string;
}

export function ScenarioList() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchScenarios = async () => {
    try {
      const { data, error } = await supabase
        .from('scenarios')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setScenarios(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to fetch scenarios",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteScenario = async (id: string) => {
    try {
      const { error } = await supabase
        .from('scenarios')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Scenario Deleted",
        description: "Scenario has been removed successfully",
      });

      fetchScenarios();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete scenario",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchScenarios();
  }, []);

  if (loading) {
    return (
      <Card className="p-6">
        <p className="text-muted-foreground text-center">Loading scenarios...</p>
      </Card>
    );
  }

  if (scenarios.length === 0) {
    return (
      <Card className="p-6">
        <p className="text-muted-foreground text-center">No saved scenarios yet</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {scenarios.map((scenario) => (
        <Card key={scenario.id} className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">
                  {scenario.scenario_name}
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div>
                  <p className="text-xs text-muted-foreground">Monthly Savings</p>
                  <p className="text-lg font-bold text-secondary">
                    ${scenario.monthly_savings?.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">ROI</p>
                  <p className="text-lg font-bold text-primary">
                    {scenario.roi_percentage?.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Payback</p>
                  <p className="text-lg font-bold text-accent">
                    {scenario.payback_months?.toFixed(1)} mo
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Created: {new Date(scenario.created_at).toLocaleDateString()}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => deleteScenario(scenario.id)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
