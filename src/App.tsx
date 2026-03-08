import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import PackagesPage from "./pages/PackagesPage";
import PackageDetail from "./pages/PackageDetail";
import VehiclesPage from "./pages/VehiclesPage";
import VehicleDetail from "./pages/VehicleDetail";
import DestinationsPage from "./pages/DestinationsPage";
import DestinationDetail from "./pages/DestinationDetail";
import OffersPage from "./pages/OffersPage";
import GalleryPage from "./pages/GalleryPage";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPackages from "./pages/admin/AdminPackages";
import AdminVehicles from "./pages/admin/AdminVehicles";
import AdminDestinations from "./pages/admin/AdminDestinations";
import AdminOffers from "./pages/admin/AdminOffers";
import AdminGallery from "./pages/admin/AdminGallery";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/packages/:id" element={<PackageDetail />} />
            <Route path="/vehicles" element={<VehiclesPage />} />
            <Route path="/vehicles/:id" element={<VehicleDetail />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/destinations/:id" element={<DestinationDetail />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />}>
              <Route index element={<Navigate to="/admin/packages" replace />} />
              <Route path="packages" element={<AdminPackages />} />
              <Route path="vehicles" element={<AdminVehicles />} />
              <Route path="destinations" element={<AdminDestinations />} />
              <Route path="offers" element={<AdminOffers />} />
              <Route path="gallery" element={<AdminGallery />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
