
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./contexts/UserContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            {/* Placeholder routes for future implementation */}
            <Route path="/chronicles" element={<NotFound />} />
            <Route path="/podcasts" element={<NotFound />} />
            <Route path="/buzz" element={<NotFound />} />
            <Route path="/concern" element={<NotFound />} />
            <Route path="/news" element={<NotFound />} />
            <Route path="/forum" element={<NotFound />} />
            <Route path="/support" element={<NotFound />} />
            <Route path="/resources" element={<NotFound />} />
            <Route path="/about" element={<NotFound />} />
            <Route path="/platform" element={<NotFound />} />
            <Route path="/voices" element={<NotFound />} />
            <Route path="/profile" element={<NotFound />} />
            <Route path="/dashboard" element={<NotFound />} />
            <Route path="/events" element={<NotFound />} />
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;
