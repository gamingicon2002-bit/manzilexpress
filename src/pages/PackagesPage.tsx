import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, MapPin, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const db = supabase.from as any;

const PackagesPage = () => {
  const { data: packages = [], isLoading } = useQuery({
    queryKey: ["packages"],
    queryFn: async () => {
      const { data } = await db("packages").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Tour Packages</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Explore our handcrafted tour packages designed for every kind of traveler.</p>
          </div>
          {isLoading ? <p className="text-center">Loading...</p> : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg: any, i: number) => (
                <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <div className="bg-card rounded-lg overflow-hidden card-hover group">
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img src={pkg.image || "/placeholder.svg"} alt={pkg.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                      {pkg.original_price && (
                        <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">
                          {Math.round(((pkg.original_price - pkg.price) / pkg.original_price) * 100)}% OFF
                        </Badge>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                        <MapPin className="w-3.5 h-3.5" /> {pkg.destination}
                        <span className="mx-1">•</span>
                        <Clock className="w-3.5 h-3.5" /> {pkg.duration}
                      </div>
                      <h3 className="font-display text-lg font-semibold mb-2 line-clamp-1">{pkg.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{pkg.short_description || pkg.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center text-xl font-bold text-primary">
                            <IndianRupee className="w-4 h-4" />{pkg.price?.toLocaleString()}
                          </span>
                          {pkg.original_price && <span className="text-sm text-muted-foreground line-through">₹{pkg.original_price.toLocaleString()}</span>}
                        </div>
                        <Link to={`/packages/${pkg.id}`}><Button size="sm" variant="outline">View Details</Button></Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default PackagesPage;
