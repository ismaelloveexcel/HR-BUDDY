import { TodoItem } from "../TodoItem";
import { useState } from "react";

export default function TodoItemExample() {
  const [completed, setCompleted] = useState(false);

  return (
    <div className="p-4 max-w-2xl space-y-4">
      <TodoItem
        id="1"
        title="Review visa renewal for Ahmed Al Mazrouei"
        description="Passport expires in 45 days, need to initiate renewal process"
        completed={completed}
        source="ai"
        dueDate="Nov 20, 2025"
        priority="high"
        onToggle={() => setCompleted(!completed)}
        onDelete={() => console.log("Delete todo")}
      />
    </div>
  );
}
