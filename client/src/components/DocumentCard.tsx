import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Eye } from "lucide-react";

interface DocumentCardProps {
  id: string;
  name: string;
  type: string;
  employee?: string;
  date: string;
  language: "en" | "ar" | "both";
  onView: () => void;
  onDownload: () => void;
}

export function DocumentCard({
  name,
  type,
  employee,
  date,
  language,
  onView,
  onDownload,
}: DocumentCardProps) {
  const languageLabels = {
    en: "English",
    ar: "Arabic",
    both: "EN/AR",
  };

  return (
    <Card className="p-4 hover-elevate active-elevate-2">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-medium truncate">{name}</h4>
          <p className="text-sm text-muted-foreground">{type}</p>
          {employee && (
            <p className="text-xs text-muted-foreground mt-1">{employee}</p>
          )}
          
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <Badge variant="outline" className="text-xs">
              {languageLabels[language]}
            </Badge>
            <span className="text-xs text-muted-foreground">{date}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={onView}
          data-testid="button-view-document"
        >
          <Eye className="w-4 h-4 mr-1" />
          View
        </Button>
        <Button
          variant="default"
          size="sm"
          className="flex-1"
          onClick={onDownload}
          data-testid="button-download-document"
        >
          <Download className="w-4 h-4 mr-1" />
          Download
        </Button>
      </div>
    </Card>
  );
}
