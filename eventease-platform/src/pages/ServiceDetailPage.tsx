import { useParams, Link, useNavigate } from "react-router-dom";
import { mockServices } from "@/data/mockData";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Star, MapPin, ArrowLeft, Calendar, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const ServiceDetailPage = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [bookingDate, setBookingDate] = useState("");
  const service = mockServices.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Service not found</h1>
        <Link to="/services"><Button className="mt-4">Back to Services</Button></Link>
      </div>
    );
  }

  const handleBook = () => {
    if (!isAuthenticated) {
      toast.error("Please login to book a service");
      navigate("/login");
      return;
    }
    if (!bookingDate) {
      toast.error("Please select a date");
      return;
    }
    toast.success("Booking request submitted successfully!");
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <Link to="/services" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Services
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl">
              <img src={service.image} alt={service.title} className="aspect-[16/9] w-full object-cover" />
            </div>
            <div className="mt-6">
              <div className="flex items-start justify-between">
                <div>
                  <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium capitalize text-primary">{service.category}</span>
                  <h1 className="font-display text-3xl font-bold text-foreground">{service.title}</h1>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {service.location}</span>
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-accent text-accent" /> {service.rating} ({service.reviews} reviews)</span>
              </div>
              <p className="mt-6 text-muted-foreground leading-relaxed">{service.description}</p>

              <div className="mt-8">
                <h3 className="mb-4 font-display text-lg font-semibold text-foreground">What's Included</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 rounded-lg bg-muted p-3">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <span className="text-sm text-foreground">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-border bg-card p-6 shadow-elevated">
              <div className="mb-4 text-center">
                <p className="text-sm text-muted-foreground">Starting from</p>
                <p className="font-display text-4xl font-bold text-primary">${service.price.toLocaleString()}</p>
              </div>
              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-medium text-foreground">Vendor</label>
                <p className="text-sm text-muted-foreground">{service.vendorName}</p>
              </div>
              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-medium text-foreground">Select Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="pl-10" />
                </div>
              </div>
              <Button onClick={handleBook} className="w-full gradient-primary border-0 text-primary-foreground" size="lg">
                Book Now
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">No payment required. Vendor will confirm availability.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;
