import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Trash2, Shield } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@/data/mockData";

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const API_BASE = (import.meta as any).env?.VITE_API_BASE || "http://localhost:3001";

  useEffect(() => {
    const token = localStorage.getItem("eventify_token");
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/users?q=${encodeURIComponent(search)}`, {
          headers: { Authorization: `Bearer ${token || ""}` },
        });
        if (res.ok) {
          const data = await res.json();
          const items: User[] = (data.items || []).map((u: any) => ({
            id: u._id || u.id,
            name: u.name,
            email: u.email,
            role: u.role,
            createdAt: u.createdAt ? String(u.createdAt).slice(0, 10) : "",
          }));
          setUsers(items);
        }
      } catch {
      }
    };
    load();
  }, [API_BASE, search]);

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setUsers(users.filter((u) => u.id !== id));
    toast.success("User removed");
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-bold text-foreground">Manage Users</h1>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((user) => (
          <div key={user.id} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-primary text-lg font-bold text-primary-foreground">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <div className="mb-3 flex items-center gap-2">
              <Shield className="h-3 w-3 text-muted-foreground" />
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium capitalize text-primary">{user.role}</span>
              <span className="text-xs text-muted-foreground">Joined {user.createdAt}</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 text-destructive hover:bg-destructive/10 gap-1" onClick={() => handleDelete(user.id)}>
                <Trash2 className="h-3 w-3" /> Remove
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;
