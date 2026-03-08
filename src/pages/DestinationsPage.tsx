import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const db = supabase.from as any;

const DestinationsPage = () => {
  const { data: destinations = [], isLoading } = useQuery({
    queryKey: ["destinations"],
    queryFn: async () => {
      const { data } = await db("destinations").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Destinations</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Discover the incredible diversity of India's most beautiful places.</p>
          </div>
          {isLoading ? <p className="text-center">Loading...</p> : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destinations.map((dest: any, i: number) => (
                <motion.div key={dest.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Link to={`/destinations/${dest.id}`} className="block group">
                    <div className="relative rounded-xl overflow-hidden aspect-[4/3] card-hover">
                      <img src={dest.image || "/placeholder.svg"} alt={dest.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">{dest.name}</h3>
                        <p className="text-primary-foreground/80 text-sm line-clamp-2">{dest.short_description || dest.description}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
          {!isLoading && destinations.length === 0 && (
            <p className="text-center text-muted-foreground">No destinations available yet.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default DestinationsPage;
