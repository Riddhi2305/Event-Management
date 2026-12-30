import { NavLink } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard, Package, Calendar, Users, Settings, BarChart3,
  ShieldCheck, CreditCard, Bell, Star, LogOut
} from "lucide-react";

const sidebarLinks = {
  user: [
    { to: "/dashboard", icon: LayoutDashboard, label: "Overview" },
    { to: "/dashboard/bookings", icon: Calendar, label: "My Bookings" },
    { to: "/dashboard/notifications", icon: Bell, label: "Notifications" },
    { to: "/dashboard/profile", icon: Settings, label: "Profile" },
  ],
  vendor: [
    { to: "/vendor", icon: LayoutDashboard, label: "Overview" },
    { to: "/vendor/services", icon: Package, label: "My Services" },
    { to: "/vendor/bookings", icon: Calendar, label: "Bookings" },
    { to: "/vendor/earnings", icon: CreditCard, label: "Earnings" },
    { to: "/vendor/reviews", icon: Star, label: "Reviews" },
    { to: "/vendor/profile", icon: Settings, label: "Profile" },
  ],
  admin: [
    { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/users", icon: Users, label: "Users" },
    { to: "/admin/vendors", icon: ShieldCheck, label: "Vendors" },
    { to: "/admin/services", icon: Package, label: "Services" },
    { to: "/admin/bookings", icon: Calendar, label: "Bookings" },
    { to: "/admin/reports", icon: BarChart3, label: "Reports" },
    { to: "/admin/settings", icon: Settings, label: "Settings" },
  ],
};

const DashboardSidebar = () => {
  const { user, logout } = useAuth();
  if (!user) return null;

  const links = sidebarLinks[user.role] || sidebarLinks.user;

  return (
    <aside className="fixed left-0 top-16 z-40 hidden h-[calc(100vh-4rem)] w-64 flex-col border-r border-border bg-card p-4 lg:flex">
      <div className="mb-6 rounded-xl bg-muted p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-sm font-bold text-primary-foreground">
            {user.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">{user.name}</p>
            <p className="text-xs capitalize text-muted-foreground">{user.role}</p>
          </div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/dashboard" || link.to === "/vendor" || link.to === "/admin"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`
            }
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={logout}
        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </button>
    </aside>
  );
};

export default DashboardSidebar;
