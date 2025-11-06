import { useState } from "react";
import { FileItem } from "@/components/FileItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Search, Link as LinkIcon, AlertCircle } from "lucide-react";

export default function OneDrive() {
  // TODO: remove mock functionality - replace with real data
  const [searchQuery, setSearchQuery] = useState("");
  const [connected, setConnected] = useState(false);

  const files = [
    {
      id: "1",
      name: "Employee_Documents",
      type: "folder" as const,
      modifiedDate: "Nov 1, 2025",
    },
    {
      id: "2",
      name: "KYC_Records",
      type: "folder" as const,
      modifiedDate: "Oct 25, 2025",
    },
    {
      id: "3",
      name: "Ahmed_Passport.pdf",
      type: "file" as const,
      size: "2.4 MB",
      modifiedDate: "Oct 28, 2025",
    },
    {
      id: "4",
      name: "Fatima_EmiratesID.pdf",
      type: "file" as const,
      size: "1.8 MB",
      modifiedDate: "Sep 15, 2025",
    },
    {
      id: "5",
      name: "Employee_Data_Q3.xlsx",
      type: "file" as const,
      size: "156 KB",
      modifiedDate: "Oct 30, 2025",
    },
    {
      id: "6",
      name: "Mohammed_VisaCopy.pdf",
      type: "file" as const,
      size: "2.1 MB",
      modifiedDate: "Aug 20, 2025",
      missing: true,
    },
  ];

  const missingDocuments = [
    {
      employee: "Mohammed Ali",
      document: "Visa Copy",
      lastUpdated: "Aug 20, 2025",
    },
    {
      employee: "Sara Ahmed",
      document: "Passport Copy",
      lastUpdated: "Jul 10, 2025",
    },
    {
      employee: "Khalid Ibrahim",
      document: "Emirates ID",
      lastUpdated: "Jun 5, 2025",
    },
  ];

  const handleView = (id: string) => {
    console.log("View file:", id);
  };

  const handleDownload = (id: string) => {
    console.log("Download file:", id);
  };

  const handleConnect = () => {
    setConnected(true);
    console.log("Connect to OneDrive");
  };

  const handleRefresh = () => {
    console.log("Refresh files");
  };

  if (!connected) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="p-8 max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <LinkIcon className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">
            Connect Your OneDrive
          </h2>
          <p className="text-muted-foreground mb-6">
            Connect your Microsoft OneDrive account to browse files, scan for
            missing KYC documents, and read Excel files
          </p>
          <Button onClick={handleConnect} data-testid="button-connect-onedrive">
            <LinkIcon className="w-4 h-4 mr-2" />
            Connect OneDrive
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            Read-only access • Secure OAuth authentication
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">OneDrive Files</h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
              Connected
            </Badge>
            <span className="text-sm text-muted-foreground">
              work@company.onmicrosoft.com
            </span>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={handleRefresh}
          data-testid="button-refresh-files"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      {missingDocuments.length > 0 && (
        <Card className="p-4 border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-red-900 dark:text-red-100">
                Missing KYC Documents Detected
              </h3>
              <p className="text-sm text-red-700 dark:text-red-200 mt-1">
                {missingDocuments.length} employees have missing or outdated documents
              </p>
              <div className="mt-3 space-y-2">
                {missingDocuments.map((item, index) => (
                  <div
                    key={index}
                    className="text-sm bg-background/50 rounded p-2"
                  >
                    <span className="font-medium">{item.employee}</span> -{" "}
                    {item.document} (Last updated: {item.lastUpdated})
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search files and folders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
          data-testid="input-search-files"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {files.map((file) => (
          <FileItem
            key={file.id}
            {...file}
            onView={() => handleView(file.id)}
            onDownload={file.type === "file" ? () => handleDownload(file.id) : undefined}
          />
        ))}
      </div>
    </div>
  );
}
