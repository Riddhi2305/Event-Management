import { useAuth } from "@/context/AuthContext";
import { mockBookings, mockNotifications, mockServices } from "@/data/mockData";
import { Calendar, Package, Bell, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const UserDashboard = () => {
  const { user } = useAuth();
  const userBookings = mockBookings.filter((b) => b.userId === "u1");
  const userNotifications = mockNotifications.filter((n) => !n.read);

  const stats = [
    { label: "Total Bookings", value: userBookings.length, icon: Calendar, color: "bg-primary/10 text-primary" },
    { label: "Active Services", value: userBookings.filter((b) => b.status === "approved").length, icon: Package, color: "bg-success/10 text-success" },
    { label: "Pending", value: userBookings.filter((b) => b.status === "pending").length, icon: TrendingUp, color: "bg-warning/10 text-warning" },
    { label: "Notifications", value: userNotifications.length, icon: Bell, color: "bg-info/10 text-info" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">Welcome back, {user?.name} 👋</h1>
        <p className="text-muted-foreground">Here's what's happening with your events</p>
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
        {/* Recent Bookings */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-foreground">Recent Bookings</h2>
            <Link to="/dashboard/bookings" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="flex flex-col gap-3">
            {userBookings.slice(0, 3).map((booking) => (
              <div key={booking.id} className="flex items-center justify-between rounded-lg bg-muted p-4">
                <div>
                  <p className="font-medium text-foreground">{booking.serviceTitle}</p>
                  <p className="text-xs text-muted-foreground">{booking.date} • {booking.vendorName}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                  booking.status === "approved" ? "bg-success/10 text-success" :
                  booking.status === "pending" ? "bg-warning/10 text-warning" :
                  booking.status === "completed" ? "bg-info/10 text-info" :
                  "bg-destructive/10 text-destructive"
                }`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Services */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-foreground">Recommended</h2>
            <Link to="/services" className="text-sm text-primary hover:underline">Browse all</Link>
          </div>
          <div className="flex flex-col gap-3">
            {mockServices.slice(0, 3).map((service) => (
              <Link key={service.id} to={`/services/${service.id}`} className="flex items-center gap-3 rounded-lg bg-muted p-3 transition-colors hover:bg-muted/80">
                <img src={service.image} alt={service.title} className="h-12 w-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{service.title}</p>
                  <p className="text-xs text-muted-foreground">{service.vendorName}</p>
                </div>
                <p className="font-display font-bold text-primary">${service.price.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
