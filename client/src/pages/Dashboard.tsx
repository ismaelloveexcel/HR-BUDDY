import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
} from "lucide-react";

export default function Dashboard() {
  // TODO: remove mock functionality - replace with real data
  const stats = [
    {
      title: "Total Employees",
      value: 60,
      icon: Users,
      trend: { value: "+5 this month", positive: true },
    },
    {
      title: "Documents Generated",
      value: 127,
      icon: FileText,
      trend: { value: "+12 this week", positive: true },
    },
    {
      title: "Pending Tasks",
      value: 8,
      icon: Clock,
      trend: { value: "-3 from last week", positive: true },
    },
    {
      title: "Missing Documents",
      value: 5,
      icon: AlertTriangle,
      trend: { value: "+2 identified", positive: false },
    },
  ];

  const recentTasks = [
    {
      id: "1",
      title: "Review visa renewal for Ahmed Al Mazrouei",
      priority: "high",
      dueDate: "Nov 20, 2025",
    },
    {
      id: "2",
      title: "Generate employment certificate for new hire",
      priority: "medium",
      dueDate: "Nov 15, 2025",
    },
    {
      id: "3",
      title: "Update Emirates ID expiry dates in system",
      priority: "low",
      dueDate: "Nov 30, 2025",
    },
  ];

  const recentDocuments = [
    {
      id: "1",
      name: "Salary Certificate - Ahmed Al Mazrouei",
      date: "Nov 5, 2025",
      language: "EN/AR",
    },
    {
      id: "2",
      name: "NOC Letter - Fatima Hassan",
      date: "Nov 4, 2025",
      language: "Arabic",
    },
    {
      id: "3",
      name: "Employment Certificate - Mohammed Ali",
      date: "Nov 3, 2025",
      language: "English",
    },
  ];

  const upcomingRenewals = [
    {
      id: "1",
      employee: "Ahmed Al Mazrouei",
      type: "Passport",
      expiryDate: "Nov 28, 2025",
      daysLeft: 22,
    },
    {
      id: "2",
      employee: "Fatima Hassan",
      type: "Emirates ID",
      expiryDate: "Dec 15, 2025",
      daysLeft: 39,
    },
    {
      id: "3",
      employee: "Mohammed Ali",
      type: "Labor Card",
      expiryDate: "Jan 10, 2026",
      daysLeft: 65,
    },
  ];

  const priorityColors = {
    high: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    low: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here's your HR overview
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Tasks</h2>
            <Button variant="ghost" size="sm" data-testid="button-view-all-tasks">
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-start justify-between p-3 rounded-lg border border-border hover-elevate"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{task.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Due: {task.dueDate}
                  </p>
                </div>
                <Badge className={`text-xs ml-2 ${priorityColors[task.priority as keyof typeof priorityColors]}`}>
                  {task.priority}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Upcoming Renewals</h2>
            <Button variant="ghost" size="sm" data-testid="button-view-all-renewals">
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {upcomingRenewals.map((renewal) => (
              <div
                key={renewal.id}
                className="flex items-start justify-between p-3 rounded-lg border border-border"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{renewal.employee}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {renewal.type} - {renewal.expiryDate}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-xs ml-2 ${
                    renewal.daysLeft < 30
                      ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                      : renewal.daysLeft < 60
                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                      : ""
                  }`}
                >
                  {renewal.daysLeft}d
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recent Documents</h2>
          <Button variant="ghost" size="sm" data-testid="button-view-all-documents">
            View All
          </Button>
        </div>
        <div className="divide-y divide-border">
          {recentDocuments.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">{doc.date}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs">
                {doc.language}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
