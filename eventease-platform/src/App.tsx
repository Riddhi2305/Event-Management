import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { PublicLayout, DashboardLayout } from "@/components/layout/Layouts";
import ProtectedRoute from "@/components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFound from "./pages/NotFound";

import UserDashboard from "./pages/dashboard/UserDashboard";
import UserBookings from "./pages/dashboard/UserBookings";
import UserNotifications from "./pages/dashboard/UserNotifications";
import UserProfile from "./pages/dashboard/UserProfile";

import VendorDashboard from "./pages/vendor/VendorDashboard";
import VendorServices from "./pages/vendor/VendorServices";
import VendorBookings from "./pages/vendor/VendorBookings";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminVendors from "./pages/admin/AdminVendors";
import AdminBookings from "./pages/admin/AdminBookings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
            <Route path="/services" element={<PublicLayout><ServicesPage /></PublicLayout>} />
            <Route path="/services/:id" element={<PublicLayout><ServiceDetailPage /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
            <Route path="/login" element={<PublicLayout><LoginPage /></PublicLayout>} />
            <Route path="/register" element={<PublicLayout><RegisterPage /></PublicLayout>} />

            {/* User Dashboard */}
            <Route path="/dashboard" element={<ProtectedRoute allowedRoles={["user"]}><DashboardLayout><UserDashboard /></DashboardLayout></ProtectedRoute>} />
            <Route path="/dashboard/bookings" element={<ProtectedRoute allowedRoles={["user"]}><DashboardLayout><UserBookings /></DashboardLayout></ProtectedRoute>} />
            <Route path="/dashboard/notifications" element={<ProtectedRoute allowedRoles={["user"]}><DashboardLayout><UserNotifications /></DashboardLayout></ProtectedRoute>} />
            <Route path="/dashboard/profile" element={<ProtectedRoute allowedRoles={["user"]}><DashboardLayout><UserProfile /></DashboardLayout></ProtectedRoute>} />

            {/* Vendor Dashboard */}
            <Route path="/vendor" element={<ProtectedRoute allowedRoles={["vendor"]}><DashboardLayout><VendorDashboard /></DashboardLayout></ProtectedRoute>} />
            <Route path="/vendor/services" element={<ProtectedRoute allowedRoles={["vendor"]}><DashboardLayout><VendorServices /></DashboardLayout></ProtectedRoute>} />
            <Route path="/vendor/bookings" element={<ProtectedRoute allowedRoles={["vendor"]}><DashboardLayout><VendorBookings /></DashboardLayout></ProtectedRoute>} />
            <Route path="/vendor/earnings" element={<ProtectedRoute allowedRoles={["vendor"]}><DashboardLayout><div className="text-center py-20"><h1 className="font-display text-2xl font-bold text-foreground">Earnings</h1><p className="text-muted-foreground">Coming soon</p></div></DashboardLayout></ProtectedRoute>} />
            <Route path="/vendor/reviews" element={<ProtectedRoute allowedRoles={["vendor"]}><DashboardLayout><div className="text-center py-20"><h1 className="font-display text-2xl font-bold text-foreground">Reviews</h1><p className="text-muted-foreground">Coming soon</p></div></DashboardLayout></ProtectedRoute>} />
            <Route path="/vendor/profile" element={<ProtectedRoute allowedRoles={["vendor"]}><DashboardLayout><UserProfile /></DashboardLayout></ProtectedRoute>} />

            {/* Admin Dashboard */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><AdminDashboard /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><AdminUsers /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/vendors" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><AdminVendors /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/services" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><ServicesPage /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/bookings" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><AdminBookings /></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><div className="text-center py-20"><h1 className="font-display text-2xl font-bold text-foreground">Reports</h1><p className="text-muted-foreground">Coming soon</p></div></DashboardLayout></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><div className="text-center py-20"><h1 className="font-display text-2xl font-bold text-foreground">Settings</h1><p className="text-muted-foreground">Coming soon</p></div></DashboardLayout></ProtectedRoute>} />

            <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
