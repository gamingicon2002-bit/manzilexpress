import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, IndianRupee, Download } from "lucide-react";
import Layout from "@/components/Layout";
import ImageSlider from "@/components/ImageSlider";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const db = supabase.from as any;

const PackageDetail = () => {
  const { id } = useParams();

  const { data: pkg, isLoading } = useQuery({
    queryKey: ["package", id],
    queryFn: async () => {
      const { data, error } = await db("packages").select("*").eq("id", id!).single();
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <Layout><div className="section-padding text-center">Loading...</div></Layout>;

  if (!pkg) {
    return (
      <Layout>
        <div className="section-padding text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Package Not Found</h1>
          <Link to="/packages"><Button>Back to Packages</Button></Link>
        </div>
      </Layout>
    );
  }

  const allImages = [pkg.image, ...(pkg.images || [])].filter(Boolean);

  const handleDownload = () => {
    if (pkg.brochure_url) {
      window.open(pkg.brochure_url, "_blank");
    }
  };

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <Link to="/packages" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Packages
          </Link>
          <ImageSlider images={allImages} alt={pkg.name} />
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm mb-4 mt-8">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {pkg.destination}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {pkg.duration}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">{pkg.name}</h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="flex items-center text-3xl font-bold text-primary"><IndianRupee className="w-5 h-5" />{pkg.price?.toLocaleString()}</span>
            {pkg.original_price && <span className="text-muted-foreground line-through text-lg">₹{pkg.original_price.toLocaleString()}</span>}
            <span className="text-sm text-muted-foreground">per person</span>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-8">{pkg.description}</p>

          {pkg.itinerary && pkg.itinerary.length > 0 && (
            <>
              <h2 className="font-display text-2xl font-bold mb-4">Itinerary</h2>
              <div className="space-y-3 mb-8">
                {pkg.itinerary.map((day: string, i: number) => (
                  <div key={i} className="flex items-start gap-3 bg-muted p-4 rounded-lg">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    <span className="pt-1">{day}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:+919876543210"><Button size="lg" className="flex-1">Book This Package</Button></a>
            {pkg.brochure_url ? (
              <Button size="lg" variant="outline" className="flex-1" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" /> Download Brochure
              </Button>
            ) : (
              <Button size="lg" variant="outline" className="flex-1" disabled>
                <Download className="w-4 h-4 mr-2" /> No Brochure Available
              </Button>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PackageDetail;
