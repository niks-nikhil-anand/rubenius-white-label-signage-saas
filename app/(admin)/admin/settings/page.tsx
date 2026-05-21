"use client";

import { useState } from "react";
import {
  Copy,
  Eye,
  EyeOff,
  Mail,
  Plus,
  Send,
  Shield,
  Trash2,
} from "lucide-react";

import { PageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const admins = [
  {
    name: "Nikhil Anand",
    email: "nikhil.anand@alucor.com",
    role: "Owner",
    twoFactor: true,
    lastActive: "2 min ago",
  },
  {
    name: "Priya Iyer",
    email: "priya@rubenius.com",
    role: "Super Admin",
    twoFactor: true,
    lastActive: "1 h ago",
  },
  {
    name: "Vikram Sahni",
    email: "vikram@rubenius.com",
    role: "Support",
    twoFactor: false,
    lastActive: "Yesterday",
  },
];

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform settings"
        description="Configure platform-wide defaults, billing, email, and security."
      />

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="billing">Billing &amp; GST</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="admins">Admins</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6">
          <GeneralTab />
        </TabsContent>
        <TabsContent value="billing" className="mt-6">
          <BillingTab />
        </TabsContent>
        <TabsContent value="email" className="mt-6">
          <EmailTab />
        </TabsContent>
        <TabsContent value="security" className="mt-6">
          <SecurityTab />
        </TabsContent>
        <TabsContent value="admins" className="mt-6">
          <AdminsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function GeneralTab() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Platform identity</CardTitle>
          <CardDescription>How Rubenius shows up in invoices and emails.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field id="platform-name" label="Platform name" defaultValue="Rubenius" />
          <Field
            id="legal-name"
            label="Legal entity"
            defaultValue="Rubenius Technologies Pvt Ltd"
          />
          <Field
            id="support-email"
            label="Support email"
            type="email"
            defaultValue="support@rubenius.com"
          />
          <Field
            id="reply-to"
            label="System reply-to"
            type="email"
            defaultValue="no-reply@rubenius.com"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Defaults</CardTitle>
          <CardDescription>Applied when a new tenant is created.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="timezone">Default timezone</Label>
            <Select defaultValue="Asia/Kolkata">
              <SelectTrigger id="timezone">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Asia/Kolkata">Asia / Kolkata (IST)</SelectItem>
                <SelectItem value="Asia/Dubai">Asia / Dubai (GST)</SelectItem>
                <SelectItem value="UTC">UTC</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="default-plan">Default plan on signup</Label>
            <Select defaultValue="Pro">
              <SelectTrigger id="default-plan">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Basic">Basic</SelectItem>
                <SelectItem value="Pro">Pro</SelectItem>
                <SelectItem value="Enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Field id="trial-days" label="Trial length (days)" type="number" defaultValue="14" />
          <Field
            id="slug-pattern"
            label="Tenant subdomain pattern"
            defaultValue="{slug}.rubenius.app"
            hint="Use {slug} for the tenant identifier."
          />
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Save</CardTitle>
          <CardDescription>Changes take effect for new tenants only.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button>Save changes</Button>
            <Button variant="ghost">Discard</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function BillingTab() {
  const [showKey, setShowKey] = useState(false);
  const key = showKey ? "rzp_live_K8s27ZMxQ9p4LfQv" : "rzp_live_••••••••••••";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Razorpay</CardTitle>
          <CardDescription>Live keys used for subscription billing.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="rzp-key">Key ID</Label>
            <div className="flex gap-2">
              <Input id="rzp-key" readOnly value={key} className="font-mono text-xs" />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setShowKey((v) => !v)}
                aria-label={showKey ? "Hide key" : "Show key"}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
              <Button type="button" variant="outline" size="icon" aria-label="Copy">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Field
            id="rzp-webhook"
            label="Webhook URL"
            readOnly
            defaultValue="https://api.rubenius.com/webhooks/razorpay"
          />
          <div className="flex items-center gap-2">
            <StatusBadge tone="success">Live</StatusBadge>
            <span className="text-xs text-muted-foreground">
              Webhook last verified 12 min ago
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoicing &amp; GST</CardTitle>
          <CardDescription>Applied to every tenant invoice.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field id="gstin" label="Platform GSTIN" defaultValue="27AAACR1234M1Z5" />
          <Field
            id="invoice-prefix"
            label="Invoice number prefix"
            defaultValue="INV-{YYYY}-"
          />
          <div className="grid grid-cols-2 gap-3">
            <Field id="cgst" label="CGST %" type="number" defaultValue="9" />
            <Field id="sgst" label="SGST %" type="number" defaultValue="9" />
          </div>
          <Field id="igst" label="IGST % (interstate)" type="number" defaultValue="18" />
          <div className="space-y-1.5">
            <Label htmlFor="currency">Default currency</Label>
            <Select defaultValue="INR">
              <SelectTrigger id="currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="INR">₹ Indian Rupee (INR)</SelectItem>
                <SelectItem value="USD">$ US Dollar (USD)</SelectItem>
                <SelectItem value="AED">د.إ UAE Dirham (AED)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardContent className="flex justify-end gap-2 py-4">
          <Button variant="ghost">Discard</Button>
          <Button>Save billing settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}

function EmailTab() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-4 w-4" /> AWS SES
          </CardTitle>
          <CardDescription>Transactional email provider.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="ses-region">Region</Label>
            <Select defaultValue="ap-south-1">
              <SelectTrigger id="ses-region">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ap-south-1">ap-south-1 (Mumbai)</SelectItem>
                <SelectItem value="us-east-1">us-east-1 (N. Virginia)</SelectItem>
                <SelectItem value="eu-west-1">eu-west-1 (Ireland)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Field
            id="ses-from"
            label="From address"
            type="email"
            defaultValue="no-reply@rubenius.com"
          />
          <Field id="ses-from-name" label="From name" defaultValue="Rubenius" />
          <div className="flex items-center gap-2">
            <StatusBadge tone="success">Verified</StatusBadge>
            <span className="text-xs text-muted-foreground">SPF, DKIM, DMARC aligned</span>
          </div>
          <Separator />
          <div className="flex items-end gap-2">
            <Field
              id="ses-test"
              label="Send a test email"
              type="email"
              defaultValue="nikhil.anand@alucor.com"
            />
            <Button>
              <Send className="h-4 w-4" />
              Send test
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>System events to email super admins.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <ToggleRow id="notif-failed-payment" label="Failed payment" defaultChecked />
          <ToggleRow id="notif-tenant-signup" label="New tenant signup" defaultChecked />
          <ToggleRow id="notif-refund" label="Refund issued" defaultChecked />
          <ToggleRow id="notif-screen-mass-offline" label="Mass screen offline (>10 screens)" defaultChecked />
          <ToggleRow id="notif-weekly-digest" label="Weekly platform digest" />
          <ToggleRow id="notif-security" label="Security events (logins from new IP)" defaultChecked />
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Welcome email template</CardTitle>
          <CardDescription>Sent to the tenant admin on signup.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Field
            id="welcome-subject"
            label="Subject"
            defaultValue="Welcome to {tenant_name} on Rubenius"
          />
          <div className="space-y-1.5">
            <Label htmlFor="welcome-body">Body</Label>
            <Textarea
              id="welcome-body"
              rows={6}
              defaultValue={`Hi {admin_name},\n\nYour Rubenius workspace is ready at {tenant_url}.\n\nYou're on the {plan} plan with a {trial_days}-day trial.\n\nGet started: {dashboard_url}\n\n— The Rubenius team`}
              className="font-mono text-xs"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost">Preview</Button>
            <Button>Save template</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-4 w-4" /> Authentication
          </CardTitle>
          <CardDescription>Applies to super admin accounts.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <ToggleRow
            id="enforce-2fa"
            label="Enforce 2FA for all super admins"
            defaultChecked
          />
          <ToggleRow id="enforce-sso" label="Require SSO (Google Workspace)" />
          <ToggleRow id="password-rotate" label="Rotate passwords every 90 days" />
          <Separator />
          <div className="space-y-1.5">
            <Label htmlFor="session-timeout">Session timeout</Label>
            <Select defaultValue="60">
              <SelectTrigger id="session-timeout">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="240">4 hours</SelectItem>
                <SelectItem value="1440">24 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>IP allowlist</CardTitle>
          <CardDescription>
            Restrict admin panel access to specific IP ranges.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <ToggleRow id="ip-allow-enable" label="Enable IP allowlist" />
          <div className="space-y-1.5">
            <Label htmlFor="ip-ranges">Allowed CIDR ranges</Label>
            <Textarea
              id="ip-ranges"
              rows={5}
              defaultValue={"203.0.113.0/24\n198.51.100.42/32"}
              className="font-mono text-xs"
            />
            <p className="text-xs text-muted-foreground">One CIDR per line.</p>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Audit log</CardTitle>
          <CardDescription>How long to retain admin action history.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="audit-retention">Retention period</Label>
              <Select defaultValue="365">
                <SelectTrigger id="audit-retention">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 days</SelectItem>
                  <SelectItem value="90">90 days</SelectItem>
                  <SelectItem value="365">1 year</SelectItem>
                  <SelectItem value="2555">7 years (compliance)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="audit-storage">Storage</Label>
              <Select defaultValue="s3">
                <SelectTrigger id="audit-storage">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="s3">AWS S3 (default)</SelectItem>
                  <SelectItem value="cloudwatch">CloudWatch Logs</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button variant="outline" className="w-full">
                Download last 30 days
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardContent className="flex justify-end gap-2 py-4">
          <Button variant="ghost">Discard</Button>
          <Button>Save security settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}

function AdminsTab() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle>Super admins</CardTitle>
          <CardDescription>
            People with access to the Rubenius super admin panel.
          </CardDescription>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          Invite admin
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>2FA</TableHead>
              <TableHead>Last active</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {admins.map((a) => (
              <TableRow key={a.email}>
                <TableCell>
                  <div className="font-medium">{a.name}</div>
                  <div className="text-xs text-muted-foreground">{a.email}</div>
                </TableCell>
                <TableCell className="text-sm">{a.role}</TableCell>
                <TableCell>
                  <StatusBadge tone={a.twoFactor ? "success" : "warning"}>
                    {a.twoFactor ? "Enabled" : "Disabled"}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {a.lastActive}
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    aria-label="Remove admin"
                    disabled={a.role === "Owner"}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function Field({
  id,
  label,
  type = "text",
  defaultValue,
  hint,
  readOnly,
}: {
  id: string;
  label: string;
  type?: string;
  defaultValue?: string;
  hint?: string;
  readOnly?: boolean;
}) {
  return (
    <div className="space-y-1.5 flex-1">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} defaultValue={defaultValue} readOnly={readOnly} />
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function ToggleRow({
  id,
  label,
  defaultChecked,
}: {
  id: string;
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <Label
      htmlFor={id}
      className="flex cursor-pointer items-center justify-between rounded-md border bg-background px-3 py-2 text-sm font-normal"
    >
      <span>{label}</span>
      <Checkbox id={id} defaultChecked={defaultChecked} />
    </Label>
  );
}
