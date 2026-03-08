import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Wanderlust Tours</h3>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed">
              Your trusted travel partner for unforgettable journeys across India. We craft experiences that create lifelong memories.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li><Link to="/packages" className="hover:text-primary transition-colors">Tour Packages</Link></li>
              <li><Link to="/vehicles" className="hover:text-primary transition-colors">Vehicles</Link></li>
              <li><Link to="/destinations" className="hover:text-primary transition-colors">Destinations</Link></li>
              <li><Link to="/offers" className="hover:text-primary transition-colors">Special Offers</Link></li>
              <li><Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Destinations</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>Rajasthan</li>
              <li>Himalayas</li>
              <li>Goa</li>
              <li>Kerala</li>
              <li>Kashmir</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-secondary-foreground/80">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +91 98765 43210</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> info@wanderlusttours.com</li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-primary mt-0.5" /> 123 Travel Street, New Delhi, India</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/20 mt-12 pt-8 text-center text-sm text-secondary-foreground/60">
          © 2026 Wanderlust Tours. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
