import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const UserProfile = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-foreground">Profile Settings</h1>
      <div className="max-w-2xl rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-primary text-2xl font-bold text-primary-foreground">
            {user?.name.charAt(0)}
          </div>
          <div>
            <p className="font-display text-xl font-bold text-foreground">{user?.name}</p>
            <p className="text-sm capitalize text-muted-foreground">{user?.role} Account</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Full Name</label>
            <Input defaultValue={user?.name} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
            <Input defaultValue={user?.email} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Phone</label>
            <Input defaultValue={user?.phone || ""} placeholder="+1 (555) 000-0000" />
          </div>
        </div>
        <Button className="mt-6 gradient-primary border-0 text-primary-foreground" onClick={() => toast.success("Profile updated!")}>
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default UserProfile;
