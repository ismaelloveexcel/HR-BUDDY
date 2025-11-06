import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function Settings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-semibold">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your HR assistant preferences
        </p>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Company Information</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="company-name">Company Name</Label>
            <Input
              id="company-name"
              defaultValue="Abu Dhabi Startup"
              data-testid="input-company-name"
            />
          </div>
          <div>
            <Label htmlFor="company-location">Location</Label>
            <Input
              id="company-location"
              defaultValue="Abu Dhabi, UAE"
              data-testid="input-company-location"
            />
          </div>
          <div>
            <Label htmlFor="employee-count">Total Employees</Label>
            <Input
              id="employee-count"
              type="number"
              defaultValue="60"
              data-testid="input-employee-count"
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Document Settings</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="default-language">Default Document Language</Label>
            <Select defaultValue="both">
              <SelectTrigger id="default-language" data-testid="select-default-language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ar">Arabic</SelectItem>
                <SelectItem value="both">Bilingual (EN/AR)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Auto-translate documents</Label>
              <p className="text-sm text-muted-foreground">
                Automatically translate documents between English and Arabic
              </p>
            </div>
            <Switch defaultChecked data-testid="switch-auto-translate" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Integrations</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <span className="text-xl">📧</span>
              </div>
              <div>
                <p className="font-medium">Microsoft Outlook</p>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 mt-1">
                  Connected
                </Badge>
              </div>
            </div>
            <Button variant="outline" size="sm" data-testid="button-disconnect-outlook">
              Disconnect
            </Button>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <span className="text-xl">☁️</span>
              </div>
              <div>
                <p className="font-medium">Microsoft OneDrive</p>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 mt-1">
                  Connected
                </Badge>
              </div>
            </div>
            <Button variant="outline" size="sm" data-testid="button-disconnect-onedrive">
              Disconnect
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Notifications</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Document expiry alerts</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when passports, visas, or IDs are expiring
              </p>
            </div>
            <Switch defaultChecked data-testid="switch-expiry-alerts" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Email task extraction</Label>
              <p className="text-sm text-muted-foreground">
                Automatically extract tasks from important emails
              </p>
            </div>
            <Switch defaultChecked data-testid="switch-email-extraction" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>AI suggestions</Label>
              <p className="text-sm text-muted-foreground">
                Receive AI-powered task and document suggestions
              </p>
            </div>
            <Switch defaultChecked data-testid="switch-ai-suggestions" />
          </div>
        </div>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline" data-testid="button-cancel">
          Cancel
        </Button>
        <Button data-testid="button-save-settings">Save Changes</Button>
      </div>
    </div>
  );
}
