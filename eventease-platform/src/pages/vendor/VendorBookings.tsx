import { useState } from "react";
import { mockBookings } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { toast } from "sonner";

const VendorBookings = () => {
  const [bookings, setBookings] = useState(mockBookings.filter((b) => b.vendorId === "v1"));

  const updateStatus = (id: string, status: "approved" | "rejected") => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status } : b)));
    toast.success(`Booking ${status}`);
  };

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-foreground">Booking Requests</h1>
      <div className="flex flex-col gap-4">
        {bookings.map((b) => (
          <div key={b.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display font-semibold text-foreground">{b.serviceTitle}</p>
              <p className="text-sm text-muted-foreground">Customer: {b.userName} • Date: {b.date}</p>
              <p className="text-sm font-medium text-primary">${b.totalAmount.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-2">
              {b.status === "pending" ? (
                <>
                  <Button size="sm" className="gap-1 bg-success text-success-foreground hover:bg-success/90" onClick={() => updateStatus(b.id, "approved")}>
                    <Check className="h-3 w-3" /> Approve
                  </Button>
                  <Button size="sm" variant="outline" className="gap-1 text-destructive" onClick={() => updateStatus(b.id, "rejected")}>
                    <X className="h-3 w-3" /> Reject
                  </Button>
                </>
              ) : (
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                  b.status === "approved" ? "bg-success/10 text-success" :
                  b.status === "rejected" ? "bg-destructive/10 text-destructive" :
                  "bg-info/10 text-info"
                }`}>
                  {b.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorBookings;
