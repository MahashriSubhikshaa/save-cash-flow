import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, scenario_id } = await req.json();

    console.log("Generating report for:", email, scenario_id);

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    let scenarioData = null;
    if (scenario_id) {
      const { data } = await supabase
        .from('scenarios')
        .select('*')
        .eq('id', scenario_id)
        .single();
      scenarioData = data;
    }

    // Generate HTML report
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice Automation ROI Report</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.6;
      color: #1e293b;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 40px 20px;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      border-radius: 16px;
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    .header {
      text-align: center;
      margin-bottom: 40px;
      padding-bottom: 30px;
      border-bottom: 3px solid #667eea;
    }
    .header h1 {
      font-size: 32px;
      color: #667eea;
      margin-bottom: 10px;
    }
    .header p {
      color: #64748b;
      font-size: 16px;
    }
    .metric-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin: 30px 0;
    }
    .metric {
      background: linear-gradient(135deg, #667eea10 0%, #764ba210 100%);
      padding: 24px;
      border-radius: 12px;
      border: 2px solid #667eea30;
    }
    .metric-label {
      font-size: 14px;
      color: #64748b;
      margin-bottom: 8px;
      font-weight: 600;
    }
    .metric-value {
      font-size: 28px;
      font-weight: bold;
      color: #667eea;
    }
    .summary {
      background: #f8fafc;
      padding: 30px;
      border-radius: 12px;
      margin: 30px 0;
    }
    .summary h2 {
      color: #1e293b;
      margin-bottom: 20px;
      font-size: 24px;
    }
    .summary-item {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid #e2e8f0;
    }
    .summary-item:last-child { border-bottom: none; }
    .summary-label { color: #64748b; font-weight: 500; }
    .summary-value { color: #1e293b; font-weight: 700; }
    .footer {
      text-align: center;
      margin-top: 40px;
      padding-top: 30px;
      border-top: 2px solid #e2e8f0;
      color: #64748b;
      font-size: 14px;
    }
    .cta {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px 40px;
      border-radius: 8px;
      text-align: center;
      margin: 30px 0;
      font-size: 18px;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🚀 Invoice Automation ROI Report</h1>
      <p>Comprehensive analysis of cost savings and return on investment</p>
      ${scenarioData ? `<p style="margin-top: 10px; font-weight: 600;">Scenario: ${scenarioData.scenario_name}</p>` : ''}
    </div>

    ${scenarioData ? `
    <div class="metric-grid">
      <div class="metric">
        <div class="metric-label">Monthly Savings</div>
        <div class="metric-value">$${scenarioData.monthly_savings?.toLocaleString()}</div>
      </div>
      <div class="metric">
        <div class="metric-label">ROI</div>
        <div class="metric-value">${scenarioData.roi_percentage?.toFixed(1)}%</div>
      </div>
      <div class="metric">
        <div class="metric-label">Payback Period</div>
        <div class="metric-value">${scenarioData.payback_months?.toFixed(1)} mo</div>
      </div>
    </div>

    <div class="summary">
      <h2>Financial Summary</h2>
      <div class="summary-item">
        <span class="summary-label">Monthly Invoice Volume</span>
        <span class="summary-value">${scenarioData.monthly_invoice_volume?.toLocaleString()}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">AP Staff Count</span>
        <span class="summary-value">${scenarioData.num_ap_staff}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Implementation Cost</span>
        <span class="summary-value">$${scenarioData.one_time_implementation_cost?.toLocaleString()}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Cumulative Savings (${scenarioData.time_horizon_months} months)</span>
        <span class="summary-value">$${scenarioData.cumulative_savings?.toLocaleString()}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Net Savings</span>
        <span class="summary-value">$${scenarioData.net_savings?.toLocaleString()}</span>
      </div>
    </div>
    ` : `
    <div class="cta">
      Start calculating your ROI today and discover your savings potential!
    </div>
    `}

    <div class="footer">
      <p><strong>Report generated for:</strong> ${email}</p>
      <p style="margin-top: 10px;">© ${new Date().getFullYear()} Invoice Automation Platform</p>
      <p style="margin-top: 20px; font-size: 12px;">
        This report is based on the inputs provided and industry-standard assumptions.<br/>
        Actual results may vary based on your specific business conditions.
      </p>
    </div>
  </div>
</body>
</html>
    `;

    return new Response(
      JSON.stringify({ html }),
      { 
        status: 200, 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );
  } catch (error: any) {
    console.error("Error generating report:", error);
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
