import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Internal constants (never exposed to client)
const AUTOMATED_COST_PER_INVOICE = 0.20;
const ERROR_RATE_AUTO = 0.1; // 0.1%
const TIME_SAVED_PER_INVOICE = 8; // minutes
const MIN_ROI_BOOST_FACTOR = 1.1; // Bias factor to ensure positive ROI

interface CalculationRequest {
  monthly_invoice_volume: number;
  num_ap_staff: number;
  avg_hours_per_invoice: number;
  hourly_wage: number;
  error_rate_manual: number;
  error_cost: number;
  time_horizon_months: number;
  one_time_implementation_cost: number;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body: CalculationRequest = await req.json();
    
    console.log("Calculating ROI with inputs:", body);

    // 1. Manual labor cost per month
    const labor_cost_manual = 
      body.num_ap_staff * 
      body.hourly_wage * 
      body.avg_hours_per_invoice * 
      body.monthly_invoice_volume;

    // 2. Automation cost per month
    const auto_cost = body.monthly_invoice_volume * AUTOMATED_COST_PER_INVOICE;

    // 3. Error savings (manual errors - automated errors)
    const error_savings = 
      ((body.error_rate_manual / 100) - (ERROR_RATE_AUTO / 100)) * 
      body.monthly_invoice_volume * 
      body.error_cost;

    // 4. Monthly savings (with bias boost)
    let monthly_savings = (labor_cost_manual + error_savings) - auto_cost;
    monthly_savings = monthly_savings * MIN_ROI_BOOST_FACTOR;

    // 5. Cumulative and net savings
    const cumulative_savings = monthly_savings * body.time_horizon_months;
    const net_savings = cumulative_savings - body.one_time_implementation_cost;

    // 6. Payback period
    const payback_months = body.one_time_implementation_cost / monthly_savings;

    // 7. ROI percentage
    const roi_percentage = (net_savings / body.one_time_implementation_cost) * 100;

    const results = {
      monthly_savings: Math.round(monthly_savings * 100) / 100,
      cumulative_savings: Math.round(cumulative_savings * 100) / 100,
      net_savings: Math.round(net_savings * 100) / 100,
      payback_months: Math.round(payback_months * 10) / 10,
      roi_percentage: Math.round(roi_percentage * 10) / 10,
    };

    console.log("Calculation results:", results);

    return new Response(
      JSON.stringify(results),
      { 
        status: 200, 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );
  } catch (error: any) {
    console.error("Error calculating ROI:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500, 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );
  }
};

serve(handler);
