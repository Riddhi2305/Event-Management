import { useState } from "react";
import { mockVendors } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Check, X, Star } from "lucide-react";
import { toast } from "sonner";

const AdminVendors = () => {
  const [vendors, setVendors] = useState(mockVendors);

  const toggleApproval = (id: string) => {
    setVendors(vendors.map((v) => (v.id === id ? { ...v, approved: !v.approved } : v)));
    toast.success("Vendor status updated");
  };

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-foreground">Manage Vendors</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {vendors.map((vendor) => (
          <div key={vendor.id} className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-foreground">{vendor.businessName}</h3>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${vendor.approved ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
                {vendor.approved ? "Approved" : "Pending"}
              </span>
            </div>
            <p className="mb-2 text-sm text-muted-foreground">{vendor.description}</p>
            <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="capitalize">{vendor.category}</span>
              <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-accent text-accent" /> {vendor.rating}</span>
              <span>{vendor.totalReviews} reviews</span>
            </div>
            <Button
              size="sm"
              onClick={() => toggleApproval(vendor.id)}
              className={vendor.approved ? "bg-destructive/10 text-destructive hover:bg-destructive/20 border-0" : "bg-success text-success-foreground hover:bg-success/90 border-0"}
            >
              {vendor.approved ? <><X className="mr-1 h-3 w-3" /> Revoke</> : <><Check className="mr-1 h-3 w-3" /> Approve</>}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminVendors;
