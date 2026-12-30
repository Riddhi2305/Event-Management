import { useState } from "react";
import { mockServices, Service } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const VendorServices = () => {
  const [services, setServices] = useState<Service[]>(mockServices.filter((s) => s.vendorId === "v1"));
  const [editService, setEditService] = useState<Partial<Service> | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSave = () => {
    if (!editService?.title || !editService?.price) {
      toast.error("Please fill in required fields");
      return;
    }
    if (editService.id) {
      setServices(services.map((s) => (s.id === editService.id ? { ...s, ...editService } as Service : s)));
      toast.success("Service updated!");
    } else {
      const newService: Service = {
        id: "s" + Date.now(),
        title: editService.title || "",
        category: editService.category || "venue",
        price: editService.price || 0,
        description: editService.description || "",
        vendorId: "v1",
        vendorName: "Royal Events Venue",
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600",
        rating: 0,
        reviews: 0,
        location: editService.location || "NYC",
        available: true,
        features: [],
      };
      setServices([...services, newService]);
      toast.success("Service added!");
    }
    setDialogOpen(false);
    setEditService(null);
  };

  const handleDelete = (id: string) => {
    setServices(services.filter((s) => s.id !== id));
    toast.success("Service deleted");
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-foreground">My Services</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary border-0 text-primary-foreground gap-2" onClick={() => setEditService({})}>
              <Plus className="h-4 w-4" /> Add Service
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display">{editService?.id ? "Edit Service" : "Add Service"}</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4 pt-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Title</label>
                <Input value={editService?.title || ""} onChange={(e) => setEditService({ ...editService, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Category</label>
                  <select value={editService?.category || "venue"} onChange={(e) => setEditService({ ...editService, category: e.target.value })}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                    <option value="venue">Venue</option>
                    <option value="catering">Catering</option>
                    <option value="decoration">Decoration</option>
                    <option value="photography">Photography</option>
                    <option value="music">Music & DJ</option>
                    <option value="planning">Event Planning</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Price ($)</label>
                  <Input type="number" value={editService?.price || ""} onChange={(e) => setEditService({ ...editService, price: Number(e.target.value) })} />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Location</label>
                <Input value={editService?.location || ""} onChange={(e) => setEditService({ ...editService, location: e.target.value })} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Description</label>
                <Textarea value={editService?.description || ""} onChange={(e) => setEditService({ ...editService, description: e.target.value })} rows={3} />
              </div>
              <div className="flex gap-3">
                <Button onClick={handleSave} className="flex-1 gradient-primary border-0 text-primary-foreground">Save</Button>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div key={service.id} className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
            <img src={service.image} alt={service.title} className="aspect-video w-full object-cover" />
            <div className="p-4">
              <div className="mb-1 flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium capitalize text-primary">{service.category}</span>
                <p className="font-display font-bold text-primary">${service.price.toLocaleString()}</p>
              </div>
              <h3 className="font-display font-semibold text-foreground">{service.title}</h3>
              <p className="mb-3 mt-1 text-xs text-muted-foreground line-clamp-2">{service.description}</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-1" onClick={() => { setEditService(service); setDialogOpen(true); }}>
                  <Edit className="h-3 w-3" /> Edit
                </Button>
                <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(service.id)}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorServices;
