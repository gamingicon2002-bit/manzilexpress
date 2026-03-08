import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Download, Users, IndianRupee } from "lucide-react";
import Layout from "@/components/Layout";
import ImageSlider from "@/components/ImageSlider";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const VehicleDetail = () => {
  const { id } = useParams();

  const { data: vehicle, isLoading } = useQuery({
    queryKey: ["vehicle", id],
    queryFn: async () => {
      const { data, error } = await (supabase.from as any)("vehicles").select("*").eq("id", id!).single();
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <Layout><div className="section-padding text-center">Loading...</div></Layout>;
  if (!vehicle) return <Layout><div className="section-padding text-center"><h1 className="font-display text-3xl font-bold mb-4">Vehicle Not Found</h1><Link to="/vehicles"><Button>Back to Vehicles</Button></Link></div></Layout>;

  const allImages = [vehicle.image, ...(vehicle.images || [])].filter(Boolean);

  const handleDownload = () => {
    if (vehicle.brochure_url) {
      window.open(vehicle.brochure_url, "_blank");
    }
  };

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <Link to="/vehicles" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Vehicles
          </Link>
          <ImageSlider images={allImages} alt={vehicle.name} />
          <div className="mt-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">{vehicle.name}</h1>
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm mb-4">
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {vehicle.capacity} Seater</span>
              {vehicle.price_per_km && (
                <span className="flex items-center gap-1 text-primary font-bold text-lg">
                  <IndianRupee className="w-4 h-4" />{vehicle.price_per_km}/km
                </span>
              )}
              <span className="bg-muted px-3 py-1 rounded-lg text-xs font-medium">{vehicle.type}</span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">{vehicle.description}</p>

            {vehicle.features && vehicle.features.length > 0 && (
              <>
                <h2 className="font-display text-2xl font-bold mb-4">Features</h2>
                <div className="flex flex-wrap gap-2 mb-8">
                  {vehicle.features.map((f: string, i: number) => (
                    <span key={i} className="bg-muted px-4 py-2 rounded-lg text-sm font-medium">{f}</span>
                  ))}
                </div>
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+919876543210"><Button size="lg" className="flex-1">Book This Vehicle</Button></a>
              {vehicle.brochure_url && (
                <Button size="lg" variant="outline" className="flex-1" onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-2" /> Download Brochure
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default VehicleDetail;
