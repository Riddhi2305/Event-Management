import { mockBookings } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";

const statusStyles: Record<string, string> = {
  approved: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  completed: "bg-info/10 text-info border-info/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

const UserBookings = () => {
  const bookings = mockBookings.filter((b) => b.userId === "u1");

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-foreground">My Bookings</h1>
      <div className="flex flex-col gap-4">
        {bookings.map((b) => (
          <div key={b.id} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display font-semibold text-foreground">{b.serviceTitle}</p>
              <p className="text-sm text-muted-foreground">{b.vendorName} • {b.date}</p>
            </div>
            <div className="flex items-center gap-4">
              <p className="font-display text-lg font-bold text-primary">${b.totalAmount.toLocaleString()}</p>
              <Badge variant="outline" className={statusStyles[b.status]}>{b.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserBookings;
