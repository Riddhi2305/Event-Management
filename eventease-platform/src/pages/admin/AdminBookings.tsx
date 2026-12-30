import { mockBookings } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";

const statusStyles: Record<string, string> = {
  approved: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  completed: "bg-info/10 text-info border-info/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

const AdminBookings = () => (
  <div>
    <h1 className="mb-6 font-display text-2xl font-bold text-foreground">All Bookings</h1>
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted">
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Service</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Customer</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Vendor</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Date</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Amount</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockBookings.map((b) => (
              <tr key={b.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3 text-sm font-medium text-foreground">{b.serviceTitle}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{b.userName}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{b.vendorName}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{b.date}</td>
                <td className="px-4 py-3 text-sm font-semibold text-primary">${b.totalAmount.toLocaleString()}</td>
                <td className="px-4 py-3"><Badge variant="outline" className={statusStyles[b.status]}>{b.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default AdminBookings;
