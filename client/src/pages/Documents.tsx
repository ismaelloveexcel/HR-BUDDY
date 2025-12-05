import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, FileText, Loader2, Eye, Download, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Document, Employee } from "@shared/schema";
import { format } from "date-fns";

export default function Documents() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterLanguage, setFilterLanguage] = useState("all");
  const [viewingDocument, setViewingDocument] = useState<Document | null>(null);
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [selectedDocumentType, setSelectedDocumentType] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  const { data: documents = [], isLoading: loadingDocuments } = useQuery<Document[]>({
    queryKey: ["/api/documents"],
  });

  const { data: employees = [] } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  const generateMutation = useMutation({
    mutationFn: async (data: { employeeId: string; documentType: string; language: string }) => {
      return await apiRequest("POST", "/api/documents/generate", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
      setShowGenerateDialog(false);
      setSelectedEmployee("");
      setSelectedDocumentType("");
      setSelectedLanguage("en");
      toast({
        title: "Document generated",
        description: "Your document has been created successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate document. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/documents/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
      toast({
        title: "Document deleted",
        description: "The document has been removed",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete document. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getEmployeeName = (employeeId: string | null) => {
    if (!employeeId) return undefined;
    const employee = employees.find((e) => e.id === employeeId);
    return employee?.name;
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = !searchQuery || 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.type.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = filterType === "all" || 
      doc.type.toLowerCase().includes(filterType.toLowerCase());
    
    const matchesLanguage = filterLanguage === "all" || doc.language === filterLanguage;

    return matchesSearch && matchesType && matchesLanguage;
  });

  const handleView = (doc: Document) => {
    setViewingDocument(doc);
  };

  const handleDownload = (doc: Document) => {
    const blob = new Blob([doc.content || ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${doc.name}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: "Document downloaded",
      description: `${doc.name} has been downloaded`,
    });
  };

  const handleGenerate = () => {
    if (!selectedEmployee || !selectedDocumentType) {
      toast({
        title: "Missing information",
        description: "Please select an employee and document type",
        variant: "destructive",
      });
      return;
    }
    generateMutation.mutate({
      employeeId: selectedEmployee,
      documentType: selectedDocumentType,
      language: selectedLanguage,
    });
  };

  if (loadingDocuments) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-semibold">Documents</h1>
            <p className="text-muted-foreground mt-1">
              Generate and manage employee documents
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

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
          <Button 
            data-testid="button-generate-document"
            onClick={() => setShowGenerateDialog(true)}
          >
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
            <SelectItem value="employment_certificate">Employment Certificate</SelectItem>
            <SelectItem value="salary_certificate">Salary Certificate</SelectItem>
            <SelectItem value="noc">NOC Letter</SelectItem>
            <SelectItem value="experience">Experience Letter</SelectItem>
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

      {filteredDocuments.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-medium mb-2">No documents found</h3>
          <p className="text-muted-foreground mb-4">
            {documents.length === 0 
              ? "Get started by generating your first document"
              : "Try adjusting your search or filter criteria"}
          </p>
          <Button 
            data-testid="button-generate-first-document"
            onClick={() => setShowGenerateDialog(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Generate Document
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocuments.map((doc) => (
            <DocumentCard
              key={doc.id}
              id={doc.id}
              name={doc.name}
              type={doc.type}
              employee={getEmployeeName(doc.employeeId)}
              date={format(new Date(doc.createdAt), "MMM dd, yyyy")}
              language={doc.language as "en" | "ar" | "both"}
              onView={() => handleView(doc)}
              onDownload={() => handleDownload(doc)}
            />
          ))}
        </div>
      )}

      <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Generate Document</DialogTitle>
            <DialogDescription>
              Select an employee and document type to generate an HR document.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Employee</label>
              <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                <SelectTrigger data-testid="select-generate-employee">
                  <SelectValue placeholder="Select an employee" />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((emp) => (
                    <SelectItem key={emp.id} value={emp.id}>
                      {emp.name} - {emp.department}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Document Type</label>
              <Select value={selectedDocumentType} onValueChange={setSelectedDocumentType}>
                <SelectTrigger data-testid="select-generate-document-type">
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="employment_certificate">Employment Certificate</SelectItem>
                  <SelectItem value="salary_certificate">Salary Certificate</SelectItem>
                  <SelectItem value="noc">NOC Letter (No Objection Certificate)</SelectItem>
                  <SelectItem value="experience_letter">Experience Letter</SelectItem>
                  <SelectItem value="promotion_letter">Promotion Letter</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Language</label>
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger data-testid="select-generate-language">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ar">Arabic</SelectItem>
                  <SelectItem value="both">Bilingual (English & Arabic)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setShowGenerateDialog(false)}
              data-testid="button-cancel-generate"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleGenerate}
              disabled={generateMutation.isPending || !selectedEmployee || !selectedDocumentType}
              data-testid="button-confirm-generate"
            >
              {generateMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewingDocument} onOpenChange={() => setViewingDocument(null)}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {viewingDocument?.name}
            </DialogTitle>
            <DialogDescription>
              {viewingDocument?.type} - {viewingDocument && format(new Date(viewingDocument.createdAt), "MMMM dd, yyyy")}
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-auto max-h-[50vh] border rounded-md p-4 bg-muted/30">
            <pre className="whitespace-pre-wrap text-sm font-mono">
              {viewingDocument?.content || "No content available"}
            </pre>
          </div>
          <DialogFooter>
            <Button 
              variant="outline"
              onClick={() => setViewingDocument(null)}
              data-testid="button-close-view"
            >
              <X className="w-4 h-4 mr-2" />
              Close
            </Button>
            <Button
              onClick={() => viewingDocument && handleDownload(viewingDocument)}
              data-testid="button-download-viewed"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
