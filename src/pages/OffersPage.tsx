import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const db = supabase.from as any;

const OffersPage = () => {
  const { data: offers = [], isLoading } = useQuery({
    queryKey: ["offers"],
    queryFn: async () => {
      const { data } = await db("special_offers").select("*").eq("is_active", true).order("created_at", { ascending: false });
      return data || [];
    },
  });

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Special Offers</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Grab these limited-time deals before they're gone!</p>
          </div>
          {isLoading ? <p className="text-center">Loading...</p> : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {offers.map((offer: any, i: number) => (
                <motion.div key={offer.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}>
                  <div className="bg-card rounded-xl overflow-hidden card-hover">
                    <div className="relative aspect-video overflow-hidden">
                      <img src={offer.image || "/placeholder.svg"} alt={offer.title} className="w-full h-full object-cover" loading="lazy" />
                      {offer.discount_percent && (
                        <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-sm px-3 py-1">
                          {offer.discount_percent}% OFF
                        </Badge>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold mb-2">{offer.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{offer.description}</p>
                      {offer.discount_text && <p className="text-primary font-bold mb-2">{offer.discount_text}</p>}
                      {offer.valid_until && <p className="text-xs text-muted-foreground mb-4">Valid until {new Date(offer.valid_until).toLocaleDateString()}</p>}
                      <a href="tel:+919876543210"><Button className="w-full">Grab This Deal</Button></a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          {!isLoading && offers.length === 0 && (
            <p className="text-center text-muted-foreground">No active offers right now. Check back soon!</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default OffersPage;
