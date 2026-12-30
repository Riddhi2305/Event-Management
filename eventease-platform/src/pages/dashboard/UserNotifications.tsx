import { mockNotifications } from "@/data/mockData";
import { Bell, CreditCard, Settings } from "lucide-react";

const iconMap = { booking: Bell, payment: CreditCard, system: Settings };

const UserNotifications = () => (
  <div>
    <h1 className="mb-6 font-display text-2xl font-bold text-foreground">Notifications</h1>
    <div className="flex flex-col gap-3">
      {mockNotifications.map((n) => {
        const Icon = iconMap[n.type];
        return (
          <div key={n.id} className={`flex items-start gap-4 rounded-xl border border-border bg-card p-4 shadow-card ${!n.read ? "border-l-4 border-l-primary" : ""}`}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-foreground">{n.message}</p>
              <p className="mt-1 text-xs text-muted-foreground">{n.createdAt}</p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default UserNotifications;
