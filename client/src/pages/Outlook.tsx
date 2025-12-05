import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  AlertCircle, 
  MessageSquare, 
  CheckSquare, 
  ShieldAlert,
  ExternalLink,
  Info,
  Calendar,
  Bell
} from "lucide-react";
import { Link } from "wouter";

export default function Outlook() {
  const suggestedTasks = [
    {
      title: "Check visa renewal reminders",
      source: "Common email pattern",
      priority: "high",
    },
    {
      title: "Review labor card expiry notifications",
      source: "Government emails",
      priority: "high",
    },
    {
      title: "Process insurance renewal emails",
      source: "Annual task",
      priority: "medium",
    },
    {
      title: "Handle recruitment communications",
      source: "Ongoing activity",
      priority: "low",
    },
  ];

  const alternativeOptions = [
    {
      title: "AI Assistant",
      description: "Use the AI to help create tasks and reminders based on your HR activities",
      icon: MessageSquare,
      action: "Open Assistant",
      link: "/assistant",
    },
    {
      title: "Task Management",
      description: "Manually add tasks from emails or let AI suggest tasks based on expiring documents",
      icon: CheckSquare,
      action: "Go to Tasks",
      link: "/todos",
    },
  ];

  const priorityColors = {
    high: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    low: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">Outlook Integration</h1>
          <p className="text-muted-foreground mt-1">
            Email task extraction and search
          </p>
        </div>
        <Badge variant="outline" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
          <ShieldAlert className="w-3 h-3 mr-1" />
          Admin Approval Required
        </Badge>
      </div>

      <Card className="p-6 border-yellow-200 dark:border-yellow-900/30 bg-yellow-50 dark:bg-yellow-900/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">Outlook Integration Requires Admin Approval</h3>
            <p className="text-muted-foreground mt-1">
              Your organization's Microsoft account requires administrator consent to connect third-party applications.
              This is a security policy set by your IT department.
            </p>
            
            <div className="mt-4 p-4 bg-background/50 rounded-lg">
              <h4 className="font-medium flex items-center gap-2">
                <Info className="w-4 h-4" />
                What you can do:
              </h4>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">1.</span>
                  Contact your IT administrator to request approval for Outlook integration
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">2.</span>
                  Use a personal Microsoft account (@outlook.com, @hotmail.com) which doesn't require admin approval
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">3.</span>
                  Use the alternative options below to manage tasks manually
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {alternativeOptions.map((option) => (
          <Card key={option.title} className="p-6 hover-elevate">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <option.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{option.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{option.description}</p>
                <Link href={option.link}>
                  <Button variant="outline" size="sm" className="mt-3" data-testid={`button-${option.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {option.action}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Common HR Email Tasks
          </h2>
          <Badge variant="outline">Suggested</Badge>
        </div>
        <p className="text-muted-foreground mb-4">
          Based on typical HR workflows, consider adding these tasks to your to-do list:
        </p>
        <div className="space-y-3">
          {suggestedTasks.map((task, index) => (
            <div 
              key={index}
              className="flex items-center justify-between p-3 rounded-lg border border-border"
            >
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{task.title}</p>
                  <p className="text-sm text-muted-foreground">{task.source}</p>
                </div>
              </div>
              <Badge className={`text-xs ${priorityColors[task.priority as keyof typeof priorityColors]}`}>
                {task.priority}
              </Badge>
            </div>
          ))}
        </div>
        <Link href="/todos">
          <Button className="w-full mt-4" data-testid="button-add-suggested-tasks">
            <CheckSquare className="w-4 h-4 mr-2" />
            Add Tasks Manually
          </Button>
        </Link>
      </Card>

      <Card className="p-6 bg-muted/30">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Info className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">When Integration is Approved</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Once your IT administrator approves the integration, you'll be able to:
            </p>
            <ul className="mt-2 text-sm text-muted-foreground space-y-1">
              <li>• Automatically scan emails for HR-related tasks</li>
              <li>• Search emails by keywords (visa, passport, renewal, etc.)</li>
              <li>• Extract tasks from email content using AI</li>
              <li>• View calendar events for document renewals</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
