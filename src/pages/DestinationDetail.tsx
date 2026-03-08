import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Download, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import ImageSlider from "@/components/ImageSlider";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const DestinationDetail = () => {
  const { id } = useParams();

  const { data: dest, isLoading } = useQuery({
    queryKey: ["destination", id],
    queryFn: async () => {
      const { data, error } = await (supabase.from as any)("destinations").select("*").eq("id", id!).single();
      if (error) throw error;
      return data;
    },
  });

  const { data: relatedPackages } = useQuery({
    queryKey: ["packages-by-dest", dest?.name],
    enabled: !!dest?.name,
    queryFn: async () => {
      const { data } = await (supabase.from as any)("packages").select("*").eq("destination", dest!.name);
      return data || [];
    },
  });

  if (isLoading) return <Layout><div className="section-padding text-center">Loading...</div></Layout>;
  if (!dest) return <Layout><div className="section-padding text-center"><h1 className="font-display text-3xl font-bold mb-4">Destination Not Found</h1><Link to="/destinations"><Button>Back to Destinations</Button></Link></div></Layout>;

  const allImages = [dest.image, ...(dest.images || [])].filter(Boolean);

  const handleDownload = () => {
    if (dest.brochure_url) {
      window.open(dest.brochure_url, "_blank");
    }
  };

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <Link to="/destinations" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Destinations
          </Link>
          <ImageSlider images={allImages} alt={dest.name} />
          <div className="mt-8">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <MapPin className="w-4 h-4" /> {dest.best_time && `Best time: ${dest.best_time}`}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">{dest.name}</h1>
            <p className="text-muted-foreground leading-relaxed mb-6">{dest.description}</p>

            {dest.highlights && dest.highlights.length > 0 && (
              <>
                <h2 className="font-display text-2xl font-bold mb-4">Highlights</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {dest.highlights.map((h: string, i: number) => (
                    <div key={i} className="flex items-start gap-3 bg-muted p-4 rounded-lg">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</div>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {relatedPackages && relatedPackages.length > 0 && (
              <>
                <h2 className="font-display text-2xl font-bold mb-4">Available Packages</h2>
                <div className="space-y-2 mb-8">
                  {relatedPackages.map((p: any) => (
                    <Link key={p.id} to={`/packages/${p.id}`} className="block bg-muted p-4 rounded-lg hover:bg-muted/80 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{p.name}</span>
                        <span className="text-primary font-bold">₹{p.price?.toLocaleString()}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+919876543210"><Button size="lg" className="flex-1">Enquire Now</Button></a>
              {dest.brochure_url && (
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

export default DestinationDetail;
