import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { categories, mockServices } from "@/data/mockData";
import { ArrowRight, Star, MapPin, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const HomePage = () => {
  const featuredServices = mockServices.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, hsl(16 85% 58% / 0.3), transparent 50%), radial-gradient(circle at 80% 50%, hsl(43 96% 56% / 0.3), transparent 50%)" }} />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary">
                ✨ Your Perfect Event Starts Here
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
              className="mb-6 font-display text-4xl font-bold leading-tight text-secondary-foreground lg:text-6xl"
            >
              Create <span className="text-gradient">Unforgettable</span> Events with Ease
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-8 text-lg text-secondary-foreground/70"
            >
              Discover top-rated venues, caterers, photographers and more. Book everything you need for your dream event in one place.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/services">
                <Button size="lg" className="gradient-primary border-0 text-primary-foreground gap-2 px-8 text-base shadow-glow">
                  Explore Services <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="border-secondary-foreground/20 bg-secondary-foreground/5 text-secondary-foreground hover:bg-secondary-foreground/10 px-8 text-base">
                  Become a Vendor
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="container mx-auto mt-16 px-4">
          <div className="mx-auto grid max-w-2xl grid-cols-3 gap-8 text-center">
            {[
              { label: "Happy Clients", value: "2,500+" },
              { label: "Events Booked", value: "5,000+" },
              { label: "Trusted Vendors", value: "350+" },
            ].map((stat, i) => (
              <motion.div key={stat.label} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
                <p className="font-display text-2xl font-bold text-primary lg:text-3xl">{stat.value}</p>
                <p className="text-sm text-secondary-foreground/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-3xl font-bold text-foreground">Browse by Category</h2>
            <p className="text-muted-foreground">Find the perfect service for every aspect of your event</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat, i) => (
              <motion.div key={cat.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link
                  to={`/services?category=${cat.id}`}
                  className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-elevated hover:-translate-y-1"
                >
                  <span className="text-4xl">{cat.icon}</span>
                  <span className="font-display font-semibold text-foreground">{cat.name}</span>
                  <span className="text-xs text-muted-foreground">{cat.count} services</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="mb-3 font-display text-3xl font-bold text-foreground">Featured Services</h2>
              <p className="text-muted-foreground">Top-rated services loved by our customers</p>
            </div>
            <Link to="/services">
              <Button variant="outline" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, i) => (
              <motion.div key={service.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link to={`/services/${service.id}`} className="group block overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:shadow-elevated">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={service.image} alt={service.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute right-3 top-3 rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                      {service.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="mb-1 font-display font-semibold text-foreground">{service.title}</h3>
                    <div className="mb-2 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {service.location}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                        <span className="text-sm font-medium text-foreground">{service.rating}</span>
                        <span className="text-xs text-muted-foreground">({service.reviews})</span>
                      </div>
                      <p className="font-display text-lg font-bold text-primary">${service.price.toLocaleString()}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-3xl font-bold text-foreground">Why Choose Eventify</h2>
            <p className="text-muted-foreground">Everything you need for a seamless event experience</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Verified Vendors", desc: "All vendors are vetted and reviewed to ensure quality service.", icon: CheckCircle2 },
              { title: "Easy Booking", desc: "Browse, compare, and book services in just a few clicks.", icon: Star },
              { title: "Secure Payments", desc: "Safe and transparent payment processing for peace of mind.", icon: MapPin },
            ].map((item, i) => (
              <motion.div key={item.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="rounded-xl border border-border bg-card p-8 shadow-card transition-all hover:shadow-elevated"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg gradient-primary">
                  <item.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-primary-foreground">Ready to Plan Your Dream Event?</h2>
          <p className="mb-8 text-primary-foreground/80">Join thousands of happy customers who trust Eventify</p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="px-8 text-base font-semibold">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
