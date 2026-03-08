import { useAuth } from "@/hooks/useAuth";
import { Navigate, Link, Outlet, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Package, Car, MapPin, Tag, Image, LogOut, LayoutDashboard } from "lucide-react";

const tabs = [
  { to: "/admin/packages", label: "Packages", icon: Package },
  { to: "/admin/vehicles", label: "Vehicles", icon: Car },
  { to: "/admin/destinations", label: "Destinations", icon: MapPin },
  { to: "/admin/offers", label: "Offers", icon: Tag },
  { to: "/admin/gallery", label: "Gallery", icon: Image },
];

const AdminDashboard = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const location = useLocation();

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-5 h-5 text-primary" />
            <span className="font-display text-xl font-bold">Admin Panel</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/"><Button variant="ghost" size="sm">View Site</Button></Link>
            <Button variant="outline" size="sm" onClick={signOut}><LogOut className="w-4 h-4 mr-1" /> Logout</Button>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <Link key={tab.to} to={tab.to}>
              <Button variant={location.pathname.startsWith(tab.to) ? "default" : "outline"} size="sm" className="gap-2">
                <tab.icon className="w-4 h-4" /> {tab.label}
              </Button>
            </Link>
          ))}
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminDashboard;
