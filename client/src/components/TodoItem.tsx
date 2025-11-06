import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Calendar, Trash2 } from "lucide-react";

interface TodoItemProps {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  source: "manual" | "email" | "ai";
  dueDate?: string;
  priority?: "low" | "medium" | "high";
  onToggle: () => void;
  onDelete: () => void;
}

export function TodoItem({
  title,
  description,
  completed,
  source,
  dueDate,
  priority,
  onToggle,
  onDelete,
}: TodoItemProps) {
  const priorityColors = {
    low: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    high: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  };

  return (
    <div className="flex items-start gap-3 p-4 rounded-lg border border-border hover-elevate">
      <Checkbox
        checked={completed}
        onCheckedChange={onToggle}
        className="mt-1"
        data-testid="checkbox-todo"
      />
      
      <div className="flex-1 min-w-0">
        <h4 className={`font-medium ${completed ? "line-through text-muted-foreground" : ""}`}>
          {title}
        </h4>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
        
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          {source === "email" && (
            <Badge variant="outline" className="text-xs">
              <Mail className="w-3 h-3 mr-1" />
              From Email
            </Badge>
          )}
          {source === "ai" && (
            <Badge variant="outline" className="text-xs">
              AI Suggested
            </Badge>
          )}
          {priority && (
            <Badge className={`text-xs ${priorityColors[priority]}`}>
              {priority}
            </Badge>
          )}
          {dueDate && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {dueDate}
            </span>
          )}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={onDelete}
        className="flex-shrink-0"
        data-testid="button-delete-todo"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
