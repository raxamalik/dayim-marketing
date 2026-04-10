import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import PropertyDetail from "./pages/PropertyDetail";
import ContactPage from "./pages/ContactPage";
import PropertiesPage from "./pages/PropertiesPage";
import NotFound from "./pages/NotFound";
import ProjectsPage from "./pages/ProjectsPage";
import { PropertiesProvider } from "@/providers/PropertiesProvider";
import Project_1 from "./pages/Project_1";
import Project_2 from "./pages/Project_2";
import Project_3 from "./pages/Project_3";
import InventoryDetailedPage from "./components/InventoryDetailedPage";
import FloorPlan from "./components/floorplan";

const queryClient = new QueryClient();

const ScrollManager = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ block: "start" });
        });
      }
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <PropertiesProvider>
        <BrowserRouter>
          <ScrollManager />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/properties/:slug" element={<PropertyDetail />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="/dayim-signature-apartments" element={<Project_1 />} />
            <Route path="/:projectSlug/residences/:unitSlug" element={<InventoryDetailedPage />} />
            <Route path="/:projectSlug/floor-plan" element={<FloorPlan />} />
            <Route path="/dayim-living" element={<Project_2 />} />
            <Route path="/dayim-zindagi" element={<Project_3 />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </PropertiesProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
