import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FolderOpen, 
  AlertCircle, 
  Upload, 
  FileText, 
  ShieldAlert,
  ExternalLink,
  CheckCircle2,
  Info
} from "lucide-react";
import { Link } from "wouter";

export default function OneDrive() {
  const [showAlternatives, setShowAlternatives] = useState(true);

  const alternativeOptions = [
    {
      title: "Manual Document Upload",
      description: "Upload employee documents directly through the Documents page",
      icon: Upload,
      action: "Go to Documents",
      link: "/documents",
    },
    {
      title: "AI Assistant",
      description: "Ask the AI to help track missing documents and suggest actions",
      icon: FileText,
      action: "Open Assistant",
      link: "/assistant",
    },
  ];

  const kycChecklist = [
    { document: "Passport", description: "Valid passport with at least 6 months validity" },
    { document: "Emirates ID", description: "Valid Emirates ID card" },
    { document: "Visa", description: "Valid UAE residence visa" },
    { document: "Labor Card", description: "Ministry of Labor work permit" },
    { document: "Photo", description: "Recent passport-size photo" },
    { document: "Educational Certificates", description: "Attested educational documents" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">OneDrive Files</h1>
          <p className="text-muted-foreground mt-1">
            Document storage and KYC tracking
          </p>
        </div>
        <Badge variant="outline" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
          <ShieldAlert className="w-3 h-3 mr-1" />
          Admin Approval Required
        </Badge>
      </div>

      <Card className="p-6 border-yellow-200 dark:border-yellow-900/30 bg-yellow-50 dark:bg-yellow-900/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">OneDrive Integration Requires Admin Approval</h3>
            <p className="text-muted-foreground mt-1">
              Your organization's Microsoft account requires administrator consent to connect third-party applications.
              This is a security policy set by your IT department.
            </p>
            
            <div className="mt-4 p-4 bg-background/50 rounded-lg">
              <h4 className="font-medium flex items-center gap-2">
                <Info className="w-4 h-4" />
                What you can do:
              </h4>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">1.</span>
                  Contact your IT administrator to request approval for OneDrive integration
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">2.</span>
                  Use a personal Microsoft account (@outlook.com, @hotmail.com) which doesn't require admin approval
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">3.</span>
                  Use the alternative options below to manage documents manually
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {alternativeOptions.map((option) => (
          <Card key={option.title} className="p-6 hover-elevate">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <option.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{option.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{option.description}</p>
                <Link href={option.link}>
                  <Button variant="outline" size="sm" className="mt-3" data-testid={`button-${option.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {option.action}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <FolderOpen className="w-5 h-5" />
            KYC Document Checklist
          </h2>
          <Badge variant="outline">UAE Requirements</Badge>
        </div>
        <p className="text-muted-foreground mb-4">
          Ensure each employee has the following documents on file for compliance:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {kycChecklist.map((item) => (
            <div 
              key={item.document}
              className="flex items-start gap-3 p-3 rounded-lg border border-border"
            >
              <CheckCircle2 className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="font-medium">{item.document}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-muted/30">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Info className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">When Integration is Approved</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Once your IT administrator approves the integration, you'll be able to:
            </p>
            <ul className="mt-2 text-sm text-muted-foreground space-y-1">
              <li>• Browse and search OneDrive files directly</li>
              <li>• Automatically detect missing KYC documents</li>
              <li>• Read Excel files for employee data import</li>
              <li>• Link documents to employee profiles</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
