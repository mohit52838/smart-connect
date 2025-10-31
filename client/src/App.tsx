import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import DigitalLiteracy from "@/pages/DigitalLiteracy";
import UpiFinance from "@/pages/UpiFinance";
import JobsSkills from "@/pages/JobsSkills";
import Schemes from "@/pages/Schemes";
import Stories from "@/pages/Stories";
import Contact from "@/pages/Contact";
import Volunteer from "@/pages/Volunteer";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/not-found";

function Router() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar language={language} onLanguageChange={setLanguage} />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/digital-literacy" component={DigitalLiteracy} />
          <Route path="/upi-finance" component={UpiFinance} />
          <Route path="/jobs-skills" component={JobsSkills} />
          <Route path="/schemes" component={Schemes} />
          <Route path="/stories" component={Stories} />
          <Route path="/contact" component={Contact} />
          <Route path="/volunteer" component={Volunteer} />
          <Route path="/admin" component={Admin} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer language={language} />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <Router />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
