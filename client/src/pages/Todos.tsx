import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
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
import { Plus, Sparkles, Loader2 } from "lucide-react";
import type { Todo } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Todos() {
  const { toast } = useToast();
  const [filterSource, setFilterSource] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const { data: todos = [], isLoading } = useQuery<Todo[]>({
    queryKey: ["/api/todos"],
  });

  const toggleMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("POST", `/api/todos/${id}/toggle`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/todos"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/todos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/todos"] });
      toast({
        title: "Task deleted",
        description: "The task has been successfully removed",
      });
    },
  });

  const handleToggle = (id: string) => {
    toggleMutation.mutate(id);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSource = filterSource === "all" || todo.source === filterSource;
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "pending" && !todo.completed) ||
      (filterStatus === "completed" && todo.completed);

    return matchesSource && matchesStatus;
  });

  const incompleteTodos = filteredTodos.filter((t) => !t.completed);
  const completedTodos = filteredTodos.filter((t) => t.completed);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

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
                  id={todo.id}
                  title={todo.title}
                  description={todo.description || undefined}
                  completed={todo.completed}
                  source={todo.source as "manual" | "email" | "ai"}
                  dueDate={todo.dueDate ? new Date(todo.dueDate).toLocaleDateString() : undefined}
                  priority={todo.priority as "low" | "medium" | "high" | undefined}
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
                  id={todo.id}
                  title={todo.title}
                  description={todo.description || undefined}
                  completed={todo.completed}
                  source={todo.source as "manual" | "email" | "ai"}
                  dueDate={todo.dueDate ? new Date(todo.dueDate).toLocaleDateString() : undefined}
                  priority={todo.priority as "low" | "medium" | "high" | undefined}
                  onToggle={() => handleToggle(todo.id)}
                  onDelete={() => handleDelete(todo.id)}
                />
              ))}
            </div>
          </Card>
        )}

        {filteredTodos.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-lg font-medium mb-2">No tasks yet</p>
            <p className="text-muted-foreground mb-4">
              Add tasks manually or let the AI assistant suggest them
            </p>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" data-testid="button-add-first-task-ai">
                <Sparkles className="w-4 h-4 mr-2" />
                AI Suggestions
              </Button>
              <Button data-testid="button-add-first-task">
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
