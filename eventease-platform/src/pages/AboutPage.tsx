import { CheckCircle2, Users, Award, Heart } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const AboutPage = () => (
  <div>
    <section className="gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="font-display text-4xl font-bold text-secondary-foreground lg:text-5xl">About Eventify</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-secondary-foreground/70">
          We're on a mission to make event planning effortless, connecting people with the best vendors and services.
        </p>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground">Our Story</h2>
            <p className="mb-4 text-muted-foreground leading-relaxed">
              Eventify was founded with a simple idea: planning events should be joyful, not stressful. We noticed how fragmented the event planning industry was — finding vendors, comparing prices, and managing bookings all happened across different platforms and phone calls.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, Eventify is a trusted marketplace connecting thousands of customers with top-rated event service providers. From intimate gatherings to grand celebrations, we make every event unforgettable.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Users, value: "2,500+", label: "Happy Clients" },
              { icon: Award, value: "350+", label: "Verified Vendors" },
              { icon: Heart, value: "5,000+", label: "Events Booked" },
              { icon: CheckCircle2, value: "98%", label: "Satisfaction" },
            ].map((stat, i) => (
              <motion.div key={stat.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="rounded-xl border border-border bg-card p-6 text-center shadow-card">
                <stat.icon className="mx-auto mb-2 h-8 w-8 text-primary" />
                <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default AboutPage;
