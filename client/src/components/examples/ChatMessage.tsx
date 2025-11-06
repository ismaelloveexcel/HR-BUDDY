import { ChatMessage } from "../ChatMessage";

export default function ChatMessageExample() {
  return (
    <div className="p-4 max-w-2xl space-y-4">
      <ChatMessage
        role="user"
        content="Find all employees with expiring passports in the next 60 days"
        timestamp="2:30 PM"
      />
      <ChatMessage
        role="assistant"
        content="I found 3 employees with passports expiring in the next 60 days:

1. Ahmed Al Mazrouei - Expires Nov 28, 2025
2. Fatima Hassan - Expires Dec 15, 2025
3. Mohammed Ali - Expires Jan 2, 2026

Would you like me to generate renewal reminders for them?"
        timestamp="2:30 PM"
      />
    </div>
  );
}
