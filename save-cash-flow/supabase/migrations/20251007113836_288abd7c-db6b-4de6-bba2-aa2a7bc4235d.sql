-- Create scenarios table for storing ROI calculations
CREATE TABLE public.scenarios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  scenario_name TEXT NOT NULL,
  monthly_invoice_volume INTEGER NOT NULL,
  num_ap_staff INTEGER NOT NULL,
  avg_hours_per_invoice NUMERIC(5,2) NOT NULL,
  hourly_wage NUMERIC(10,2) NOT NULL,
  error_rate_manual NUMERIC(5,2) NOT NULL,
  error_cost NUMERIC(10,2) NOT NULL,
  time_horizon_months INTEGER NOT NULL,
  one_time_implementation_cost NUMERIC(12,2) DEFAULT 0,
  monthly_savings NUMERIC(12,2),
  cumulative_savings NUMERIC(12,2),
  net_savings NUMERIC(12,2),
  payback_months NUMERIC(10,2),
  roi_percentage NUMERIC(10,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.scenarios ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to read scenarios (public calculator)
CREATE POLICY "Anyone can view scenarios"
  ON public.scenarios
  FOR SELECT
  USING (true);

-- Create policy to allow anyone to insert scenarios
CREATE POLICY "Anyone can create scenarios"
  ON public.scenarios
  FOR INSERT
  WITH CHECK (true);

-- Create policy to allow anyone to delete scenarios
CREATE POLICY "Anyone can delete scenarios"
  ON public.scenarios
  FOR DELETE
  USING (true);

-- Create updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Add trigger for automatic timestamp updates
CREATE TRIGGER update_scenarios_updated_at
  BEFORE UPDATE ON public.scenarios
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create email_leads table for gated report downloads
CREATE TABLE public.email_leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  scenario_id UUID REFERENCES public.scenarios(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on email_leads
ALTER TABLE public.email_leads ENABLE ROW LEVEL SECURITY;

-- Policy for email leads
CREATE POLICY "Anyone can create email leads"
  ON public.email_leads
  FOR INSERT
  WITH CHECK (true);