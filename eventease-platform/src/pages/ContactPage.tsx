import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

const ContactPage = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
  };

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="font-display text-4xl font-bold text-foreground">Get in Touch</h1>
          <p className="mt-2 text-muted-foreground">We'd love to hear from you</p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-8 shadow-card">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Name</label>
                  <Input placeholder="Your name" required />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
                  <Input type="email" placeholder="you@example.com" required />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Subject</label>
                <Input placeholder="How can we help?" required />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Message</label>
                <Textarea placeholder="Tell us more..." rows={5} required />
              </div>
              <Button type="submit" className="gradient-primary border-0 text-primary-foreground" size="lg">
                Send Message
              </Button>
            </form>
          </div>
          <div className="flex flex-col gap-6">
            {[
              { icon: Mail, title: "Email", info: "hello@eventify.com" },
              { icon: Phone, title: "Phone", info: "+1 (555) 123-4567" },
              { icon: MapPin, title: "Office", info: "123 Event St, New York, NY 10001" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-xl border border-border bg-card p-6 shadow-card">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg gradient-primary">
                  <item.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.info}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
