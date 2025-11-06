import { useState } from "react";
import { EmailListItem } from "@/components/EmailListItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Search, Link as LinkIcon } from "lucide-react";

export default function Outlook() {
  // TODO: remove mock functionality - replace with real data
  const [searchQuery, setSearchQuery] = useState("");
  const [connected, setConnected] = useState(false);

  const emails = [
    {
      id: "1",
      from: "hr@mohre.gov.ae",
      subject: "Labor Card Renewal Reminder",
      preview:
        "This is a reminder that the labor card for employee Ahmed Al Mazrouei will expire on...",
      date: "2 hours ago",
      unread: true,
      hasAttachment: true,
    },
    {
      id: "2",
      from: "finance@company.ae",
      subject: "Salary Review for Q4",
      preview:
        "Please find attached the salary review spreadsheet for the fourth quarter...",
      date: "Yesterday",
      unread: false,
      hasAttachment: true,
    },
    {
      id: "3",
      from: "visa@dnrd.ae",
      subject: "Visa Approval - Mohammed Ali",
      preview: "The visa application for Mohammed Ali has been approved. Please proceed with...",
      date: "2 days ago",
      unread: true,
      hasAttachment: false,
    },
    {
      id: "4",
      from: "recruiter@talentpool.ae",
      subject: "Candidate Shortlist for Developer Role",
      preview: "We have shortlisted 5 candidates for the senior developer position. Please review...",
      date: "3 days ago",
      unread: false,
      hasAttachment: true,
    },
    {
      id: "5",
      from: "insurance@provider.ae",
      subject: "Group Health Insurance Renewal",
      preview: "Your company's group health insurance is due for renewal on December 31st...",
      date: "4 days ago",
      unread: false,
      hasAttachment: true,
    },
  ];

  const handleEmailClick = (id: string) => {
    console.log("Email clicked:", id);
  };

  const handleConnect = () => {
    setConnected(true);
    console.log("Connect to Outlook");
  };

  const handleRefresh = () => {
    console.log("Refresh emails");
  };

  if (!connected) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="p-8 max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <LinkIcon className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">
            Connect Your Outlook Account
          </h2>
          <p className="text-muted-foreground mb-6">
            Connect your Microsoft Outlook account to check emails, extract tasks,
            and search for documents and keywords
          </p>
          <Button onClick={handleConnect} data-testid="button-connect-outlook">
            <LinkIcon className="w-4 h-4 mr-2" />
            Connect Outlook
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
          <h1 className="text-3xl font-semibold">Outlook Integration</h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
              Connected
            </Badge>
            <span className="text-sm text-muted-foreground">
              work@company.ae
            </span>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={handleRefresh}
          data-testid="button-refresh-emails"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search emails and attachments..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
          data-testid="input-search-emails"
        />
      </div>

      <Card className="overflow-hidden">
        <div className="divide-y divide-border">
          {emails.map((email) => (
            <EmailListItem
              key={email.id}
              {...email}
              onClick={() => handleEmailClick(email.id)}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}
