import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import ChiSonoPage from "./pages/ChiSonoPage";
import AreeAttivitaPage from "./pages/AreeAttivitaPage";
import MetodoPage from "./pages/MetodoPage";
import ApprofondimentiPage from "./pages/ApprofondimentiPage";
import ContattiPage from "./pages/ContattiPage";
import PrivacyPage from "./pages/PrivacyPage";
import CookiePage from "./pages/CookiePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/chi-sono" element={<ChiSonoPage />} />
            <Route path="/aree-attivita" element={<AreeAttivitaPage />} />
            <Route path="/metodo" element={<MetodoPage />} />
            <Route path="/approfondimenti" element={<ApprofondimentiPage />} />
            <Route path="/contatti" element={<ContattiPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/cookie" element={<CookiePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
