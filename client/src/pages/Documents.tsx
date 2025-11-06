import { useState } from "react";
import { DocumentCard } from "@/components/DocumentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search, Upload } from "lucide-react";

export default function Documents() {
  // TODO: remove mock functionality - replace with real data
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterLanguage, setFilterLanguage] = useState("all");

  const documents = [
    {
      id: "1",
      name: "Employment Certificate",
      type: "Official Letter",
      employee: "Ahmed Al Mazrouei",
      date: "Nov 5, 2025",
      language: "both" as const,
    },
    {
      id: "2",
      name: "Salary Certificate",
      type: "Financial Document",
      employee: "Fatima Hassan",
      date: "Nov 4, 2025",
      language: "ar" as const,
    },
    {
      id: "3",
      name: "NOC Letter",
      type: "Official Letter",
      employee: "Mohammed Ali",
      date: "Nov 3, 2025",
      language: "en" as const,
    },
    {
      id: "4",
      name: "Contract Extension",
      type: "Contract",
      employee: "Sara Ahmed",
      date: "Nov 2, 2025",
      language: "both" as const,
    },
    {
      id: "5",
      name: "Promotion Letter",
      type: "Official Letter",
      employee: "Khalid Ibrahim",
      date: "Nov 1, 2025",
      language: "en" as const,
    },
    {
      id: "6",
      name: "Experience Certificate",
      type: "Official Letter",
      employee: "Layla Mohammed",
      date: "Oct 30, 2025",
      language: "both" as const,
    },
  ];

  const handleView = (id: string) => {
    console.log("View document:", id);
  };

  const handleDownload = (id: string) => {
    console.log("Download document:", id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">Documents</h1>
          <p className="text-muted-foreground mt-1">
            Generate and manage employee documents
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" data-testid="button-upload-template">
            <Upload className="w-4 h-4 mr-2" />
            Upload Template
          </Button>
          <Button data-testid="button-generate-document">
            <Plus className="w-4 h-4 mr-2" />
            Generate Document
          </Button>
        </div>
      </div>

      <div className="flex gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[250px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-documents"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[180px]" data-testid="select-document-type">
            <SelectValue placeholder="Document Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="official">Official Letter</SelectItem>
            <SelectItem value="financial">Financial</SelectItem>
            <SelectItem value="contract">Contract</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterLanguage} onValueChange={setFilterLanguage}>
          <SelectTrigger className="w-[180px]" data-testid="select-language">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Languages</SelectItem>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="ar">Arabic</SelectItem>
            <SelectItem value="both">Bilingual</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents.map((doc) => (
          <DocumentCard
            key={doc.id}
            {...doc}
            onView={() => handleView(doc.id)}
            onDownload={() => handleDownload(doc.id)}
          />
        ))}
      </div>
    </div>
  );
}
