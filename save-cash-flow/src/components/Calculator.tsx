import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator as CalcIcon, TrendingUp, DollarSign, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface CalculatorInputs {
  scenario_name: string;
  monthly_invoice_volume: number;
  num_ap_staff: number;
  avg_hours_per_invoice: number;
  hourly_wage: number;
  error_rate_manual: number;
  error_cost: number;
  time_horizon_months: number;
  one_time_implementation_cost: number;
}

interface CalculationResults {
  monthly_savings: number;
  cumulative_savings: number;
  net_savings: number;
  payback_months: number;
  roi_percentage: number;
}

export function Calculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    scenario_name: "My Scenario",
    monthly_invoice_volume: 2000,
    num_ap_staff: 3,
    avg_hours_per_invoice: 0.17,
    hourly_wage: 30,
    error_rate_manual: 0.5,
    error_cost: 100,
    time_horizon_months: 36,
    one_time_implementation_cost: 50000,
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [loading, setLoading] = useState(false);

  const calculateROI = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('calculate-roi', {
        body: inputs,
      });

      if (error) throw error;

      setResults(data);
    } catch (error: any) {
      toast({
        title: "Calculation Error",
        description: error.message || "Failed to calculate ROI",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const saveScenario = async () => {
    if (!results) {
      toast({
        title: "No Results",
        description: "Please calculate ROI first",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from('scenarios').insert({
        ...inputs,
        ...results,
      });

      if (error) throw error;

      toast({
        title: "Scenario Saved",
        description: `"${inputs.scenario_name}" has been saved successfully`,
      });
    } catch (error: any) {
      toast({
        title: "Save Error",
        description: error.message || "Failed to save scenario",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculateROI();
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card className="p-6 bg-gradient-to-br from-card to-muted/20 border-border/50 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-lg bg-primary/10">
            <CalcIcon className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Calculator Inputs</h2>
        </div>

        <div className="space-y-6">
          <div>
            <Label htmlFor="scenario_name" className="text-sm font-medium text-foreground">
              Scenario Name
            </Label>
            <Input
              id="scenario_name"
              value={inputs.scenario_name}
              onChange={(e) => setInputs({ ...inputs, scenario_name: e.target.value })}
              className="mt-2"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="monthly_invoice_volume" className="text-sm font-medium text-foreground">
                Monthly Invoice Volume
              </Label>
              <Input
                id="monthly_invoice_volume"
                type="number"
                value={inputs.monthly_invoice_volume}
                onChange={(e) =>
                  setInputs({ ...inputs, monthly_invoice_volume: Number(e.target.value) })
                }
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="num_ap_staff" className="text-sm font-medium text-foreground">
                AP Staff Count
              </Label>
              <Input
                id="num_ap_staff"
                type="number"
                value={inputs.num_ap_staff}
                onChange={(e) => setInputs({ ...inputs, num_ap_staff: Number(e.target.value) })}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="avg_hours_per_invoice" className="text-sm font-medium text-foreground">
                Hours per Invoice
              </Label>
              <Input
                id="avg_hours_per_invoice"
                type="number"
                step="0.01"
                value={inputs.avg_hours_per_invoice}
                onChange={(e) =>
                  setInputs({ ...inputs, avg_hours_per_invoice: Number(e.target.value) })
                }
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="hourly_wage" className="text-sm font-medium text-foreground">
                Hourly Wage ($)
              </Label>
              <Input
                id="hourly_wage"
                type="number"
                value={inputs.hourly_wage}
                onChange={(e) => setInputs({ ...inputs, hourly_wage: Number(e.target.value) })}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="error_rate_manual" className="text-sm font-medium text-foreground">
                Error Rate (%)
              </Label>
              <Input
                id="error_rate_manual"
                type="number"
                step="0.1"
                value={inputs.error_rate_manual}
                onChange={(e) =>
                  setInputs({ ...inputs, error_rate_manual: Number(e.target.value) })
                }
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="error_cost" className="text-sm font-medium text-foreground">
                Cost per Error ($)
              </Label>
              <Input
                id="error_cost"
                type="number"
                value={inputs.error_cost}
                onChange={(e) => setInputs({ ...inputs, error_cost: Number(e.target.value) })}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="time_horizon_months" className="text-sm font-medium text-foreground">
                Time Horizon (months)
              </Label>
              <Input
                id="time_horizon_months"
                type="number"
                value={inputs.time_horizon_months}
                onChange={(e) =>
                  setInputs({ ...inputs, time_horizon_months: Number(e.target.value) })
                }
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="one_time_implementation_cost" className="text-sm font-medium text-foreground">
                Implementation Cost ($)
              </Label>
              <Input
                id="one_time_implementation_cost"
                type="number"
                value={inputs.one_time_implementation_cost}
                onChange={(e) =>
                  setInputs({ ...inputs, one_time_implementation_cost: Number(e.target.value) })
                }
                className="mt-2"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={calculateROI}
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-primary to-primary-light hover:opacity-90 transition-opacity"
            >
              {loading ? "Calculating..." : "Calculate ROI"}
            </Button>
            <Button
              onClick={saveScenario}
              disabled={loading || !results}
              variant="outline"
              className="flex-1"
            >
              Save Scenario
            </Button>
          </div>
        </div>
      </Card>

      {results && (
        <div className="space-y-6">
          <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/30 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-secondary/20">
                <DollarSign className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Savings</p>
                <p className="text-3xl font-bold text-secondary">
                  ${results.monthly_savings.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-primary/20">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ROI</p>
                <p className="text-3xl font-bold text-primary">
                  {results.roi_percentage.toFixed(1)}%
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-accent/20">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payback Period</p>
                <p className="text-3xl font-bold text-accent">
                  {results.payback_months.toFixed(1)} months
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-border/50 shadow-lg">
            <h3 className="text-lg font-semibold text-foreground mb-4">Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cumulative Savings</span>
                <span className="font-semibold text-foreground">
                  ${results.cumulative_savings.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Net Savings</span>
                <span className="font-semibold text-foreground">
                  ${results.net_savings.toLocaleString()}
                </span>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
