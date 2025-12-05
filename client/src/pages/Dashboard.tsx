import { useQuery } from "@tanstack/react-query";
import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import {
  Users,
  FileText,
  AlertTriangle,
  Clock,
  Loader2,
} from "lucide-react";
import type { Employee, Document, Todo } from "@shared/schema";
import { format, differenceInDays, parseISO } from "date-fns";

export default function Dashboard() {
  const { data: employees = [], isLoading: loadingEmployees } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  const { data: documents = [], isLoading: loadingDocuments } = useQuery<Document[]>({
    queryKey: ["/api/documents"],
  });

  const { data: todos = [], isLoading: loadingTodos } = useQuery<Todo[]>({
    queryKey: ["/api/todos"],
  });

  const { data: expiringEmployees = [] } = useQuery<Employee[]>({
    queryKey: ["/api/employees/expiring", 90],
    queryFn: async () => {
      const res = await fetch("/api/employees/expiring/90");
      if (!res.ok) throw new Error("Failed to fetch expiring employees");
      return res.json();
    },
  });

  const isLoading = loadingEmployees || loadingDocuments || loadingTodos;

  const pendingTodos = todos.filter((t) => !t.completed);

  const getUpcomingRenewals = () => {
    const renewals: {
      id: string;
      employee: string;
      type: string;
      expiryDate: string;
      daysLeft: number;
    }[] = [];

    expiringEmployees.forEach((emp) => {
      const today = new Date();
      
      if (emp.passportExpiry) {
        const expiry = new Date(emp.passportExpiry);
        const daysLeft = differenceInDays(expiry, today);
        if (daysLeft >= 0 && daysLeft <= 90) {
          renewals.push({
            id: `${emp.id}-passport`,
            employee: emp.name,
            type: "Passport",
            expiryDate: format(expiry, "MMM dd, yyyy"),
            daysLeft,
          });
        }
      }
      
      if (emp.emiratesIdExpiry) {
        const expiry = new Date(emp.emiratesIdExpiry);
        const daysLeft = differenceInDays(expiry, today);
        if (daysLeft >= 0 && daysLeft <= 90) {
          renewals.push({
            id: `${emp.id}-emirates`,
            employee: emp.name,
            type: "Emirates ID",
            expiryDate: format(expiry, "MMM dd, yyyy"),
            daysLeft,
          });
        }
      }
      
      if (emp.visaExpiry) {
        const expiry = new Date(emp.visaExpiry);
        const daysLeft = differenceInDays(expiry, today);
        if (daysLeft >= 0 && daysLeft <= 90) {
          renewals.push({
            id: `${emp.id}-visa`,
            employee: emp.name,
            type: "Visa",
            expiryDate: format(expiry, "MMM dd, yyyy"),
            daysLeft,
          });
        }
      }
      
      if (emp.laborCardExpiry) {
        const expiry = new Date(emp.laborCardExpiry);
        const daysLeft = differenceInDays(expiry, today);
        if (daysLeft >= 0 && daysLeft <= 90) {
          renewals.push({
            id: `${emp.id}-labor`,
            employee: emp.name,
            type: "Labor Card",
            expiryDate: format(expiry, "MMM dd, yyyy"),
            daysLeft,
          });
        }
      }
    });

    return renewals.sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 5);
  };

  const upcomingRenewals = getUpcomingRenewals();

  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      icon: Users,
      trend: { value: `${employees.filter(e => e.status === "active").length} active`, positive: true },
    },
    {
      title: "Documents Generated",
      value: documents.length,
      icon: FileText,
      trend: { value: "View all documents", positive: true },
    },
    {
      title: "Pending Tasks",
      value: pendingTodos.length,
      icon: Clock,
      trend: { value: `${todos.filter(t => t.completed).length} completed`, positive: true },
    },
    {
      title: "Expiring Documents",
      value: upcomingRenewals.length,
      icon: AlertTriangle,
      trend: { 
        value: upcomingRenewals.length > 0 ? "Needs attention" : "All clear", 
        positive: upcomingRenewals.length === 0 
      },
    },
  ];

  const recentTasks = pendingTodos.slice(0, 3);
  const recentDocuments = documents.slice(0, 5);

  const priorityColors = {
    high: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    low: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  };

  const languageLabels = {
    en: "English",
    ar: "Arabic",
    both: "EN/AR",
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's your HR overview
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-6">
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-8 w-16" />
            </Card>
          ))}
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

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
          <div className="flex items-center justify-between mb-4 gap-2">
            <h2 className="text-xl font-semibold">Recent Tasks</h2>
            <Link href="/todos">
              <Button variant="ghost" size="sm" data-testid="button-view-all-tasks">
                View All
              </Button>
            </Link>
          </div>
          {recentTasks.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No pending tasks</p>
              <Link href="/todos">
                <Button variant="outline" size="sm" className="mt-2" data-testid="button-add-task-dashboard">
                  Add a task
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start justify-between p-3 rounded-lg border border-border hover-elevate gap-2"
                  data-testid={`task-item-${task.id}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{task.title}</p>
                    {task.dueDate && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Due: {format(new Date(task.dueDate), "MMM dd, yyyy")}
                      </p>
                    )}
                  </div>
                  <Badge className={`text-xs shrink-0 ${priorityColors[task.priority as keyof typeof priorityColors] || priorityColors.medium}`}>
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4 gap-2">
            <h2 className="text-xl font-semibold">Upcoming Renewals</h2>
            <Link href="/employees">
              <Button variant="ghost" size="sm" data-testid="button-view-all-renewals">
                View All
              </Button>
            </Link>
          </div>
          {upcomingRenewals.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <AlertTriangle className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No upcoming renewals</p>
              <p className="text-sm mt-1">All documents are up to date</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingRenewals.map((renewal) => (
                <div
                  key={renewal.id}
                  className="flex items-start justify-between p-3 rounded-lg border border-border gap-2"
                  data-testid={`renewal-item-${renewal.id}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{renewal.employee}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {renewal.type} - {renewal.expiryDate}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-xs shrink-0 ${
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
          )}
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4 gap-2">
          <h2 className="text-xl font-semibold">Recent Documents</h2>
          <Link href="/documents">
            <Button variant="ghost" size="sm" data-testid="button-view-all-documents">
              View All
            </Button>
          </Link>
        </div>
        {recentDocuments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No documents generated yet</p>
            <Link href="/documents">
              <Button variant="outline" size="sm" className="mt-2" data-testid="button-generate-document-dashboard">
                Generate your first document
              </Button>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {recentDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0 gap-3"
                data-testid={`document-item-${doc.id}`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(doc.createdAt), "MMM dd, yyyy")}
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs shrink-0">
                  {languageLabels[doc.language as keyof typeof languageLabels] || doc.language}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
