import { Badge } from "@/components/ui/badge";
import { Paperclip } from "lucide-react";

interface EmailListItemProps {
  id: string;
  from: string;
  subject: string;
  preview: string;
  date: string;
  unread: boolean;
  hasAttachment: boolean;
  onClick: () => void;
}

export function EmailListItem({
  from,
  subject,
  preview,
  date,
  unread,
  hasAttachment,
  onClick,
}: EmailListItemProps) {
  return (
    <div
      className={`p-4 border-b border-border cursor-pointer hover-elevate ${
        unread ? "bg-accent/30" : ""
      }`}
      onClick={onClick}
      data-testid="email-item"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {unread && (
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
            )}
            <span className={`text-sm ${unread ? "font-semibold" : "font-medium"}`}>
              {from}
            </span>
            {hasAttachment && (
              <Paperclip className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            )}
          </div>
          <h4 className={`text-sm mb-1 ${unread ? "font-semibold" : ""}`}>
            {subject}
          </h4>
          <p className="text-sm text-muted-foreground truncate">{preview}</p>
        </div>
        <span className="text-xs text-muted-foreground flex-shrink-0">
          {date}
        </span>
      </div>
    </div>
  );
}
