import { StatCard } from "../StatCard";
import { Users } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <StatCard
        title="Total Employees"
        value={60}
        icon={Users}
        trend={{ value: "+5 this month", positive: true }}
      />
    </div>
  );
}
