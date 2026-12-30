import { mockBookings, mockServices } from "@/data/mockData";
import { Package, Calendar, DollarSign, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const VendorDashboard = () => {
  const vendorServices = mockServices.filter((s) => s.vendorId === "v1");
  const vendorBookings = mockBookings.filter((b) => b.vendorId === "v1");
  const revenue = vendorBookings.filter((b) => b.status === "approved" || b.status === "completed").reduce((sum, b) => sum + b.totalAmount, 0);

  const chartData = [
    { month: "Jan", revenue: 8000 },
    { month: "Feb", revenue: 12000 },
    { month: "Mar", revenue: 9500 },
    { month: "Apr", revenue: 15000 },
    { month: "May", revenue: 11000 },
    { month: "Jun", revenue: 14000 },
  ];

  const stats = [
    { label: "Active Services", value: vendorServices.length, icon: Package, color: "bg-primary/10 text-primary" },
    { label: "Total Bookings", value: vendorBookings.length, icon: Calendar, color: "bg-info/10 text-info" },
    { label: "Revenue", value: `$${revenue.toLocaleString()}`, icon: DollarSign, color: "bg-success/10 text-success" },
    { label: "Pending", value: vendorBookings.filter((b) => b.status === "pending").length, icon: TrendingUp, color: "bg-warning/10 text-warning" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Vendor Dashboard</h1>
        <p className="text-muted-foreground">Manage your services and bookings</p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="font-display text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold text-foreground">Revenue Overview</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(var(--border))" }} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold text-foreground">Recent Bookings</h2>
          <div className="flex flex-col gap-3">
            {vendorBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between rounded-lg bg-muted p-4">
                <div>
                  <p className="font-medium text-foreground">{b.serviceTitle}</p>
                  <p className="text-xs text-muted-foreground">{b.userName} • {b.date}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                  b.status === "approved" ? "bg-success/10 text-success" :
                  b.status === "pending" ? "bg-warning/10 text-warning" :
                  "bg-muted text-muted-foreground"
                }`}>
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
