import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import LinhKien from "./pages/LinhKien";
import DichVu from "./pages/DichVu";
import Blog from "./pages/Blog";
import GioiThieu from "./pages/GioiThieu";
import LienHe from "./pages/LienHe";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/linh-kien" element={<LinhKien />} />
          <Route path="/dich-vu" element={<DichVu />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/gioi-thieu" element={<GioiThieu />} />
          <Route path="/lien-he" element={<LienHe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
