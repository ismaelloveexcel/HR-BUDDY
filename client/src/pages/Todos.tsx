import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { TodoItem } from "@/components/TodoItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Plus, Sparkles, Loader2, CheckSquare, Lightbulb } from "lucide-react";
import type { Todo, InsertTodo, Employee } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

const todoFormSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().optional(),
  priority: z.string().default("medium"),
  dueDate: z.string().optional(),
  employeeId: z.string().optional(),
});

type TodoFormValues = z.infer<typeof todoFormSchema>;

interface AISuggestion {
  title: string;
  description: string;
  priority: string;
  reason: string;
}

export default function Todos() {
  const { toast } = useToast();
  const [filterSource, setFilterSource] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showSuggestionsDialog, setShowSuggestionsDialog] = useState(false);
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([]);

  const { data: todos = [], isLoading } = useQuery<Todo[]>({
    queryKey: ["/api/todos"],
  });

  const { data: employees = [] } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  const form = useForm<TodoFormValues>({
    resolver: zodResolver(todoFormSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
      dueDate: "",
      employeeId: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertTodo) => {
      return await apiRequest("POST", "/api/todos", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/todos"] });
      setShowAddDialog(false);
      form.reset();
      toast({
        title: "Task added",
        description: "Your task has been successfully added",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add task",
        variant: "destructive",
      });
    },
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

  const suggestMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/assistant/suggest-tasks", {});
      return response as unknown as { suggestions: AISuggestion[] };
    },
    onSuccess: (data) => {
      setSuggestions(data.suggestions || []);
      setShowSuggestionsDialog(true);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to get AI suggestions. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleToggle = (id: string) => {
    toggleMutation.mutate(id);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleOpenAdd = () => {
    form.reset({
      title: "",
      description: "",
      priority: "medium",
      dueDate: "",
      employeeId: "",
    });
    setShowAddDialog(true);
  };

  const onSubmit = (values: TodoFormValues) => {
    const data: InsertTodo = {
      title: values.title,
      description: values.description || null,
      priority: values.priority,
      source: "manual",
      dueDate: values.dueDate ? new Date(values.dueDate) : null,
      employeeId: values.employeeId || null,
      completed: false,
    };
    createMutation.mutate(data);
  };

  const handleAddSuggestion = (suggestion: AISuggestion) => {
    const data: InsertTodo = {
      title: suggestion.title,
      description: suggestion.description,
      priority: suggestion.priority,
      source: "ai",
      dueDate: null,
      employeeId: null,
      completed: false,
    };
    createMutation.mutate(data);
  };

  const handleGetSuggestions = () => {
    suggestMutation.mutate();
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
          <Button 
            variant="outline" 
            onClick={handleGetSuggestions}
            disabled={suggestMutation.isPending}
            data-testid="button-ai-suggest"
          >
            {suggestMutation.isPending ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 mr-2" />
            )}
            AI Suggestions
          </Button>
          <Button onClick={handleOpenAdd} data-testid="button-add-task">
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
          <div className="text-center py-16">
            <CheckSquare className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium mb-2">No tasks yet</h3>
            <p className="text-muted-foreground mb-4">
              Add tasks manually or let the AI assistant suggest them based on expiring documents
            </p>
            <div className="flex gap-2 justify-center">
              <Button 
                variant="outline" 
                onClick={handleGetSuggestions}
                disabled={suggestMutation.isPending}
                data-testid="button-add-first-task-ai"
              >
                {suggestMutation.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 mr-2" />
                )}
                AI Suggestions
              </Button>
              <Button onClick={handleOpenAdd} data-testid="button-add-first-task">
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>
          </div>
        )}
      </div>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Task</DialogTitle>
            <DialogDescription>
              Create a new task to track HR activities
            </DialogDescription>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Review visa renewal documents" 
                        {...field} 
                        data-testid="input-todo-title" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Add more details about this task..."
                        className="resize-none"
                        {...field} 
                        data-testid="input-todo-description" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Priority</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-todo-priority">
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="dueDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Due Date (Optional)</FormLabel>
                      <FormControl>
                        <Input 
                          type="date" 
                          {...field} 
                          data-testid="input-todo-due-date" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="employeeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Related Employee (Optional)</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-todo-employee">
                          <SelectValue placeholder="Select an employee" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="">None</SelectItem>
                        {employees.map((emp) => (
                          <SelectItem key={emp.id} value={emp.id}>
                            {emp.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddDialog(false)}
                  data-testid="button-cancel-todo"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createMutation.isPending}
                  data-testid="button-save-todo"
                >
                  {createMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    "Add Task"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog open={showSuggestionsDialog} onOpenChange={setShowSuggestionsDialog}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              AI Task Suggestions
            </DialogTitle>
            <DialogDescription>
              Based on your employee data and upcoming document expirations, here are some recommended tasks:
            </DialogDescription>
          </DialogHeader>
          
          {suggestions.length === 0 ? (
            <div className="text-center py-8">
              <Lightbulb className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">
                No suggestions available. Add employees with document expiry dates to get AI-powered task suggestions.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {suggestions.map((suggestion, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium">{suggestion.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {suggestion.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2 italic">
                        {suggestion.reason}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleAddSuggestion(suggestion)}
                      disabled={createMutation.isPending}
                      data-testid={`button-add-suggestion-${index}`}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowSuggestionsDialog(false)}
              data-testid="button-close-suggestions"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
