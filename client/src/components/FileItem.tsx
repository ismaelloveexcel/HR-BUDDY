import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, FolderOpen, Download, Eye } from "lucide-react";

interface FileItemProps {
  id: string;
  name: string;
  type: "file" | "folder";
  size?: string;
  modifiedDate: string;
  missing?: boolean;
  onView: () => void;
  onDownload?: () => void;
}

export function FileItem({
  name,
  type,
  size,
  modifiedDate,
  missing,
  onView,
  onDownload,
}: FileItemProps) {
  return (
    <Card className="p-4 hover-elevate">
      <div className="flex items-start gap-3">
        <div
          className={`w-10 h-10 rounded ${
            type === "folder" ? "bg-yellow-100 dark:bg-yellow-900/30" : "bg-blue-100 dark:bg-blue-900/30"
          } flex items-center justify-center flex-shrink-0`}
        >
          {type === "folder" ? (
            <FolderOpen className="w-5 h-5 text-yellow-700 dark:text-yellow-400" />
          ) : (
            <FileText className="w-5 h-5 text-blue-700 dark:text-blue-400" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-medium truncate">{name}</h4>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {size && (
              <span className="text-xs text-muted-foreground">{size}</span>
            )}
            <span className="text-xs text-muted-foreground">
              {modifiedDate}
            </span>
            {missing && (
              <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 text-xs">
                Missing Document
              </Badge>
            )}
          </div>
        </div>
      </div>

      {type === "file" && (
        <div className="flex gap-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={onView}
            data-testid="button-view-file"
          >
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
          {onDownload && (
            <Button
              variant="default"
              size="sm"
              className="flex-1"
              onClick={onDownload}
              data-testid="button-download-file"
            >
              <Download className="w-4 h-4 mr-1" />
              Download
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
