import { Calculator } from "@/components/Calculator";
import { ScenarioList } from "@/components/ScenarioList";
import { ReportDownload } from "@/components/ReportDownload";
import { TrendingUp, Zap, Target } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 backdrop-blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">ROI Calculator</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
              Calculate Your{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Automation Savings
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover how much time and money you can save by automating your invoice processing.
              Get instant insights with our intelligent calculator.
            </p>

            <div className="flex flex-wrap justify-center gap-8 pt-8">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-foreground">400%+</p>
                  <p className="text-sm text-muted-foreground">Average ROI</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-foreground">6 months</p>
                  <p className="text-sm text-muted-foreground">Avg. Payback</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs defaultValue="calculator" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
            <TabsTrigger value="calculator">Calculate</TabsTrigger>
            <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
            <TabsTrigger value="report">Report</TabsTrigger>
          </TabsList>

          <TabsContent value="calculator" className="space-y-8">
            <Calculator />
          </TabsContent>

          <TabsContent value="scenarios" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Saved Scenarios</h2>
              <p className="text-muted-foreground">
                Access and manage your previously calculated ROI scenarios
              </p>
            </div>
            <ScenarioList />
          </TabsContent>

          <TabsContent value="report" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Download Report</h2>
              <p className="text-muted-foreground">
                Get a comprehensive analysis document for stakeholder presentations
              </p>
            </div>
            <div className="max-w-2xl mx-auto">
              <ReportDownload />
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Invoice Automation Platform. 
            Results based on industry averages and your specific inputs.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
