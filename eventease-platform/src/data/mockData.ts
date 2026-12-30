export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "vendor" | "admin";
  avatar?: string;
  phone?: string;
  createdAt: string;
}

export interface Vendor {
  id: string;
  userId: string;
  businessName: string;
  description: string;
  category: string;
  approved: boolean;
  rating: number;
  totalReviews: number;
  createdAt: string;
}

export interface Service {
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
  vendorId: string;
  vendorName: string;
  image: string;
  rating: number;
  reviews: number;
  location: string;
  available: boolean;
  features: string[];
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  serviceId: string;
  serviceTitle: string;
  vendorId: string;
  vendorName: string;
  date: string;
  status: "pending" | "approved" | "rejected" | "completed";
  totalAmount: number;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: "booking" | "system" | "payment";
}

export const categories = [
  { id: "venue", name: "Venues", icon: "🏛️", count: 24 },
  { id: "catering", name: "Catering", icon: "🍽️", count: 18 },
  { id: "decoration", name: "Decoration", icon: "🎨", count: 15 },
  { id: "photography", name: "Photography", icon: "📸", count: 20 },
  { id: "music", name: "Music & DJ", icon: "🎵", count: 12 },
  { id: "planning", name: "Event Planning", icon: "📋", count: 10 },
];

export const mockUsers: User[] = [
  { id: "u1", name: "John Doe", email: "john@example.com", role: "user", phone: "+1234567890", createdAt: "2024-01-15" },
  { id: "u2", name: "Jane Smith", email: "jane@example.com", role: "user", phone: "+1234567891", createdAt: "2024-02-20" },
  { id: "u3", name: "Mike Wilson", email: "mike@example.com", role: "vendor", phone: "+1234567892", createdAt: "2024-01-10" },
  { id: "u4", name: "Sarah Johnson", email: "sarah@example.com", role: "vendor", phone: "+1234567893", createdAt: "2024-03-05" },
  { id: "u5", name: "Admin User", email: "admin@eventify.com", role: "admin", phone: "+1234567894", createdAt: "2023-12-01" },
];

export const mockVendors: Vendor[] = [
  { id: "v1", userId: "u3", businessName: "Royal Events Venue", description: "Premium event venues for all occasions", category: "venue", approved: true, rating: 4.8, totalReviews: 124, createdAt: "2024-01-10" },
  { id: "v2", userId: "u4", businessName: "Gourmet Delights Catering", description: "Exquisite catering for memorable events", category: "catering", approved: true, rating: 4.6, totalReviews: 89, createdAt: "2024-03-05" },
];

export const mockServices: Service[] = [
  { id: "s1", title: "Grand Ballroom", category: "venue", price: 5000, description: "Elegant ballroom with crystal chandeliers, accommodating up to 500 guests. Features a grand stage, dance floor, and premium sound system.", vendorId: "v1", vendorName: "Royal Events Venue", image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600", rating: 4.9, reviews: 56, location: "Downtown, NYC", available: true, features: ["500 Guests", "Stage", "Sound System", "Parking"] },
  { id: "s2", title: "Garden Paradise", category: "venue", price: 3500, description: "Beautiful outdoor garden venue perfect for weddings and intimate gatherings. Lush greenery with romantic lighting.", vendorId: "v1", vendorName: "Royal Events Venue", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600", rating: 4.7, reviews: 42, location: "Brooklyn, NYC", available: true, features: ["200 Guests", "Garden", "Lighting", "Tent Option"] },
  { id: "s3", title: "Premium Wedding Package", category: "catering", price: 8000, description: "Complete wedding catering with appetizers, main course, desserts, and beverages for up to 300 guests.", vendorId: "v2", vendorName: "Gourmet Delights Catering", image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600", rating: 4.8, reviews: 38, location: "All NYC", available: true, features: ["300 Guests", "Full Menu", "Staff", "Setup"] },
  { id: "s4", title: "Corporate Buffet", category: "catering", price: 4500, description: "Professional buffet setup for corporate events, conferences, and business meetings.", vendorId: "v2", vendorName: "Gourmet Delights Catering", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600", rating: 4.5, reviews: 27, location: "Manhattan, NYC", available: true, features: ["150 Guests", "Buffet", "Staff", "Custom Menu"] },
  { id: "s5", title: "Floral Fantasy Decor", category: "decoration", price: 3000, description: "Transform your venue with stunning floral arrangements, draping, and elegant table settings.", vendorId: "v1", vendorName: "Royal Events Venue", image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600", rating: 4.6, reviews: 31, location: "NYC Area", available: true, features: ["Flowers", "Draping", "Table Setup", "Lighting"] },
  { id: "s6", title: "Cinematic Photography", category: "photography", price: 2500, description: "Professional photography with cinematic style editing. Full day coverage with drone shots included.", vendorId: "v2", vendorName: "Gourmet Delights Catering", image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=600", rating: 4.9, reviews: 64, location: "NYC Area", available: true, features: ["Full Day", "Drone", "Editing", "Album"] },
  { id: "s7", title: "DJ & Live Band", category: "music", price: 2000, description: "Professional DJ with live band option. Complete sound and lighting setup for unforgettable entertainment.", vendorId: "v1", vendorName: "Royal Events Venue", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600", rating: 4.4, reviews: 19, location: "NYC Area", available: true, features: ["DJ", "Band", "Sound", "Lights"] },
  { id: "s8", title: "Full Event Planning", category: "planning", price: 6000, description: "End-to-end event planning and coordination. From concept to execution, we handle everything.", vendorId: "v2", vendorName: "Gourmet Delights Catering", image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600", rating: 4.7, reviews: 45, location: "NYC Area", available: true, features: ["Planning", "Coordination", "Vendors", "Timeline"] },
];

export const mockBookings: Booking[] = [
  { id: "b1", userId: "u1", userName: "John Doe", serviceId: "s1", serviceTitle: "Grand Ballroom", vendorId: "v1", vendorName: "Royal Events Venue", date: "2024-06-15", status: "approved", totalAmount: 5000, createdAt: "2024-04-01" },
  { id: "b2", userId: "u2", userName: "Jane Smith", serviceId: "s3", serviceTitle: "Premium Wedding Package", vendorId: "v2", vendorName: "Gourmet Delights Catering", date: "2024-07-20", status: "pending", totalAmount: 8000, createdAt: "2024-04-10" },
  { id: "b3", userId: "u1", userName: "John Doe", serviceId: "s6", serviceTitle: "Cinematic Photography", vendorId: "v2", vendorName: "Gourmet Delights Catering", date: "2024-06-15", status: "completed", totalAmount: 2500, createdAt: "2024-03-20" },
  { id: "b4", userId: "u2", userName: "Jane Smith", serviceId: "s5", serviceTitle: "Floral Fantasy Decor", vendorId: "v1", vendorName: "Royal Events Venue", date: "2024-08-10", status: "rejected", totalAmount: 3000, createdAt: "2024-04-15" },
  { id: "b5", userId: "u1", userName: "John Doe", serviceId: "s7", serviceTitle: "DJ & Live Band", vendorId: "v1", vendorName: "Royal Events Venue", date: "2024-09-01", status: "pending", totalAmount: 2000, createdAt: "2024-05-01" },
];

export const mockNotifications: Notification[] = [
  { id: "n1", userId: "u1", message: "Your booking for Grand Ballroom has been approved!", read: false, createdAt: "2024-04-02", type: "booking" },
  { id: "n2", userId: "u1", message: "Payment of $2,500 confirmed for Cinematic Photography", read: true, createdAt: "2024-03-21", type: "payment" },
  { id: "n3", userId: "u1", message: "New services available in your area!", read: false, createdAt: "2024-04-15", type: "system" },
];

export const monthlyBookingStats = [
  { month: "Jan", bookings: 12, revenue: 45000 },
  { month: "Feb", bookings: 19, revenue: 72000 },
  { month: "Mar", bookings: 15, revenue: 58000 },
  { month: "Apr", bookings: 25, revenue: 95000 },
  { month: "May", bookings: 32, revenue: 124000 },
  { month: "Jun", bookings: 28, revenue: 108000 },
];

export const categoryStats = [
  { name: "Venues", value: 35, fill: "hsl(16, 85%, 58%)" },
  { name: "Catering", value: 25, fill: "hsl(43, 96%, 56%)" },
  { name: "Decoration", value: 15, fill: "hsl(152, 69%, 40%)" },
  { name: "Photography", value: 20, fill: "hsl(213, 94%, 55%)" },
  { name: "Music", value: 5, fill: "hsl(280, 65%, 55%)" },
];
