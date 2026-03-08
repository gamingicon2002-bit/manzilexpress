import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Phone, ChevronDown, MapPin, Users, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/hero-travel.jpg";
import { IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { testimonials } from "@/data/travelData";

const db = supabase.from as any;

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="text-center mb-12">
    <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">{title}</h2>
    <p className="text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
  </div>
);

const Index = () => {
  const { data: packages = [] } = useQuery({
    queryKey: ["featured-packages"],
    queryFn: async () => { const { data } = await db("packages").select("*").eq("is_featured", true).limit(4); return data || []; },
  });

  const { data: destinations = [] } = useQuery({
    queryKey: ["destinations-home"],
    queryFn: async () => { const { data } = await db("destinations").select("*").limit(4); return data || []; },
  });

  const { data: vehicles = [] } = useQuery({
    queryKey: ["vehicles-home"],
    queryFn: async () => { const { data } = await db("vehicles").select("*").limit(3); return data || []; },
  });

  const { data: offers = [] } = useQuery({
    queryKey: ["offers-home"],
    queryFn: async () => { const { data } = await db("special_offers").select("*").eq("is_active", true).limit(2); return data || []; },
  });

  const { data: gallery = [] } = useQuery({
    queryKey: ["gallery-home"],
    queryFn: async () => { const { data } = await db("gallery").select("*").order("sort_order").limit(4); return data || []; },
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <img src={heroImage} alt="Travel destination" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.p initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-primary-foreground/80 text-lg mb-4 font-medium tracking-wide uppercase">Discover India's Hidden Gems</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Your Journey of a <span className="text-gradient">Lifetime</span> Starts Here
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-primary-foreground/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">Handcrafted tours, premium vehicles, and unforgettable experiences across India's most breathtaking destinations.</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/packages"><Button size="lg" className="text-base px-8">Explore Packages <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
            <a href="tel:+919876543210"><Button size="lg" variant="outline" className="text-base px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"><Phone className="w-4 h-4 mr-2" /> Call Us</Button></a>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"><ChevronDown className="w-8 h-8 text-primary-foreground/60" /></div>
      </section>

      {/* Stats */}
      <section className="bg-card border-b">
        <div className="container-wide grid grid-cols-2 md:grid-cols-4 gap-6 py-12 px-4">
          {[{ icon: MapPin, label: "Destinations", value: "50+" }, { icon: Users, label: "Happy Travelers", value: "10,000+" }, { icon: Shield, label: "Years Experience", value: "15+" }, { icon: Clock, label: "24/7 Support", value: "Always" }].map((stat, i) => (
            <motion.div key={stat.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Packages */}
      {packages.length > 0 && (
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeading title="Featured Tour Packages" subtitle="Curated experiences designed for the perfect Indian adventure" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {packages.map((pkg: any, i: number) => (
                <motion.div key={pkg.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                  <div className="bg-card rounded-lg overflow-hidden card-hover group">
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img src={pkg.image || "/placeholder.svg"} alt={pkg.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                      {pkg.original_price && <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">{Math.round(((pkg.original_price - pkg.price) / pkg.original_price) * 100)}% OFF</Badge>}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2"><MapPin className="w-3.5 h-3.5" /> {pkg.destination} <span className="mx-1">•</span> <Clock className="w-3.5 h-3.5" /> {pkg.duration}</div>
                      <h3 className="font-display text-lg font-semibold mb-2 line-clamp-1">{pkg.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{pkg.short_description || pkg.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center text-xl font-bold text-primary"><IndianRupee className="w-4 h-4" />{pkg.price?.toLocaleString()}</span>
                        <Link to={`/packages/${pkg.id}`}><Button size="sm" variant="outline">View Details</Button></Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-10"><Link to="/packages"><Button variant="outline" size="lg">View All Packages <ArrowRight className="w-4 h-4 ml-2" /></Button></Link></div>
          </div>
        </section>
      )}

      {/* Destinations */}
      {destinations.length > 0 && (
        <section className="section-padding bg-muted">
          <div className="container-wide">
            <SectionHeading title="Popular Destinations" subtitle="Explore the diverse beauty of incredible India" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {destinations.map((dest: any, i: number) => (
                <motion.div key={dest.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                  <Link to={`/destinations/${dest.id}`} className="block group">
                    <div className="relative rounded-lg overflow-hidden aspect-[3/4] card-hover">
                      <img src={dest.image || "/placeholder.svg"} alt={dest.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">{dest.name}</h3>
                        <p className="text-primary-foreground/80 text-sm">{dest.short_description}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vehicles */}
      {vehicles.length > 0 && (
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeading title="Our Fleet" subtitle="Premium vehicles for every type of journey" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {vehicles.map((v: any, i: number) => (
                <motion.div key={v.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                  <div className="bg-card rounded-lg overflow-hidden card-hover">
                    <div className="aspect-video overflow-hidden"><img src={v.image || "/placeholder.svg"} alt={v.name} className="w-full h-full object-cover" loading="lazy" /></div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold mb-1">{v.name}</h3>
                      <p className="text-muted-foreground text-sm mb-3">{v.capacity} Seater • {v.price_per_km ? `₹${v.price_per_km}/km` : ""}</p>
                      {v.features && <div className="flex flex-wrap gap-2 mb-4">{v.features.slice(0, 3).map((f: string) => <span key={f} className="text-xs bg-muted px-2 py-1 rounded">{f}</span>)}</div>}
                      <Link to={`/vehicles/${v.id}`}><Button variant="outline" size="sm" className="w-full">View Details</Button></Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-10"><Link to="/vehicles"><Button variant="outline" size="lg">View All Vehicles <ArrowRight className="w-4 h-4 ml-2" /></Button></Link></div>
          </div>
        </section>
      )}

      {/* Special Offers */}
      {offers.length > 0 && (
        <section className="section-padding bg-secondary text-secondary-foreground">
          <div className="container-wide">
            <SectionHeading title="Special Offers" subtitle="Limited time deals on our best packages" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {offers.map((offer: any, i: number) => (
                <motion.div key={offer.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                  <div className="bg-secondary-foreground/10 backdrop-blur rounded-lg overflow-hidden flex flex-col sm:flex-row">
                    <div className="sm:w-2/5 aspect-video sm:aspect-auto overflow-hidden"><img src={offer.image || "/placeholder.svg"} alt={offer.title} className="w-full h-full object-cover" loading="lazy" /></div>
                    <div className="p-6 flex-1 flex flex-col justify-center">
                      <h3 className="font-display text-xl font-bold mb-2">{offer.title}</h3>
                      <p className="text-secondary-foreground/80 text-sm mb-3">{offer.description}</p>
                      {offer.discount_text && <p className="text-primary font-bold mb-2">{offer.discount_text}</p>}
                      {offer.valid_until && <p className="text-xs text-secondary-foreground/60 mb-4">Valid until {new Date(offer.valid_until).toLocaleDateString()}</p>}
                      <Link to="/offers"><Button size="sm">Grab This Deal</Button></Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeading title="What Our Travelers Say" subtitle="Real experiences from real travelers" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <div className="bg-card p-6 rounded-lg card-hover">
                  <div className="flex gap-1 mb-4">{Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-accent text-accent" />)}</div>
                  <p className="text-muted-foreground text-sm mb-4 italic">"{t.text}"</p>
                  <div><div className="font-semibold text-sm">{t.name}</div><div className="text-xs text-muted-foreground">{t.location}</div></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      {gallery.length > 0 && (
        <section className="section-padding bg-muted">
          <div className="container-wide">
            <SectionHeading title="Travel Gallery" subtitle="Moments captured from our tours" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {gallery.map((img: any) => (
                <div key={img.id} className="aspect-square rounded-lg overflow-hidden group cursor-pointer">
                  <img src={img.image_url} alt={img.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                </div>
              ))}
            </div>
            <div className="text-center mt-8"><Link to="/gallery"><Button variant="outline" size="lg">View Full Gallery <ArrowRight className="w-4 h-4 ml-2" /></Button></Link></div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="bg-card rounded-2xl p-8 md:p-12 card-hover max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Get in touch with our travel experts and let us plan the perfect trip for you.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+919876543210"><Button size="lg" className="px-8"><Phone className="w-4 h-4 mr-2" /> Call +91 98765 43210</Button></a>
              <Link to="/packages"><Button size="lg" variant="outline" className="px-8">Browse Packages</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
