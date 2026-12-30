import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-secondary text-secondary-foreground">
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
              <span className="text-lg font-bold text-primary-foreground">E</span>
            </div>
            <span className="font-display text-xl font-bold">Eventify</span>
          </div>
          <p className="text-sm text-secondary-foreground/70">
            Your one-stop platform for discovering and booking premium event services.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-display font-semibold">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-secondary-foreground/70">
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-4 font-display font-semibold">Categories</h4>
          <div className="flex flex-col gap-2 text-sm text-secondary-foreground/70">
            <Link to="/services?category=venue" className="hover:text-primary transition-colors">Venues</Link>
            <Link to="/services?category=catering" className="hover:text-primary transition-colors">Catering</Link>
            <Link to="/services?category=photography" className="hover:text-primary transition-colors">Photography</Link>
            <Link to="/services?category=decoration" className="hover:text-primary transition-colors">Decoration</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-4 font-display font-semibold">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-secondary-foreground/70">
            <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@eventify.com</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +1 (555) 123-4567</div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> New York, NY</div>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-secondary-foreground/10 pt-8 text-center text-sm text-secondary-foreground/50">
        © {new Date().getFullYear()} Eventify. All rights reserved.   
      </div>
    </div>
  </footer>
);

export default Footer;
