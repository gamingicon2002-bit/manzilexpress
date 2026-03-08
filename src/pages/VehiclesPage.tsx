import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Users, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const db = supabase.from as any;

const VehiclesPage = () => {
  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ["vehicles"],
    queryFn: async () => {
      const { data } = await db("vehicles").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  const types = [...new Set(vehicles.map((v: any) => v.type))].filter(Boolean);

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Our Vehicles</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Premium fleet for comfortable and safe travel across India.</p>
          </div>
          {isLoading ? <p className="text-center">Loading...</p> : types.length > 0 ? (
            types.map((type: string) => (
              <div key={type} className="mb-16">
                <h2 className="font-display text-2xl font-bold mb-6 border-l-4 border-primary pl-4 capitalize">{type}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {vehicles.filter((v: any) => v.type === type).map((v: any, i: number) => (
                    <motion.div key={v.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                      <div className="bg-card rounded-lg overflow-hidden card-hover">
                        <div className="aspect-video overflow-hidden">
                          <img src={v.image || "/placeholder.svg"} alt={v.name} className="w-full h-full object-cover" loading="lazy" />
                        </div>
                        <div className="p-5">
                          <h3 className="font-display text-lg font-semibold mb-1">{v.name}</h3>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                            <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {v.capacity} Seater</span>
                            {v.price_per_km && <span className="font-semibold text-primary">₹{v.price_per_km}/km</span>}
                          </div>
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{v.short_description || v.description}</p>
                          {v.features && v.features.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {v.features.slice(0, 3).map((f: string) => (
                                <span key={f} className="text-xs bg-muted px-2 py-1 rounded">{f}</span>
                              ))}
                            </div>
                          )}
                          <Link to={`/vehicles/${v.id}`}>
                            <Button className="w-full" size="sm">View Details</Button>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted-foreground">No vehicles available yet.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default VehiclesPage;
