import { useState } from "react";
import { TodoItem } from "@/components/TodoItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Sparkles } from "lucide-react";

export default function Todos() {
  // TODO: remove mock functionality - replace with real data
  const [filterSource, setFilterSource] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const todos = [
    {
      id: "1",
      title: "Review visa renewal for Ahmed Al Mazrouei",
      description: "Passport expires in 45 days, need to initiate renewal process",
      completed: false,
      source: "ai" as const,
      dueDate: "Nov 20, 2025",
      priority: "high" as const,
    },
    {
      id: "2",
      title: "Generate employment certificate for new hire",
      description: "Sara Ahmed requires employment certificate for bank account opening",
      completed: false,
      source: "manual" as const,
      dueDate: "Nov 15, 2025",
      priority: "medium" as const,
    },
    {
      id: "3",
      title: "Review salary adjustment request from Finance",
      completed: false,
      source: "email" as const,
      dueDate: "Nov 25, 2025",
      priority: "medium" as const,
    },
    {
      id: "4",
      title: "Update Emirates ID expiry dates in system",
      description: "Bulk update required for 15 employees",
      completed: true,
      source: "manual" as const,
      dueDate: "Nov 10, 2025",
      priority: "low" as const,
    },
    {
      id: "5",
      title: "Schedule labor card renewal appointments",
      description: "3 employees have labor cards expiring in Q1 2026",
      completed: false,
      source: "ai" as const,
      dueDate: "Dec 1, 2025",
      priority: "high" as const,
    },
  ];

  const [todoList, setTodoList] = useState(todos);

  const handleToggle = (id: string) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id: string) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  };

  const incompleteTodos = todoList.filter((t) => !t.completed);
  const completedTodos = todoList.filter((t) => t.completed);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">To-Do List</h1>
          <p className="text-muted-foreground mt-1">
            {incompleteTodos.length} pending tasks
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" data-testid="button-ai-suggest">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Suggestions
          </Button>
          <Button data-testid="button-add-task">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      <div className="flex gap-4 flex-wrap">
        <Select value={filterSource} onValueChange={setFilterSource}>
          <SelectTrigger className="w-[180px]" data-testid="select-source">
            <SelectValue placeholder="Source" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sources</SelectItem>
            <SelectItem value="manual">Manual</SelectItem>
            <SelectItem value="email">From Email</SelectItem>
            <SelectItem value="ai">AI Suggested</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]" data-testid="select-status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-6">
        {incompleteTodos.length > 0 && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Pending Tasks</h2>
            <div className="space-y-3">
              {incompleteTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  {...todo}
                  onToggle={() => handleToggle(todo.id)}
                  onDelete={() => handleDelete(todo.id)}
                />
              ))}
            </div>
          </Card>
        )}

        {completedTodos.length > 0 && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Completed Tasks</h2>
            <div className="space-y-3">
              {completedTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  {...todo}
                  onToggle={() => handleToggle(todo.id)}
                  onDelete={() => handleDelete(todo.id)}
                />
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
