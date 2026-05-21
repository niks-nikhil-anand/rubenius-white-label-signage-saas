import { Key, Palette, Save } from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Workspace identity, default playback behavior, and access controls."
        actions={
          <Button>
            <Save className="h-4 w-4" />
            Save changes
          </Button>
        }
      />

      <Tabs defaultValue="workspace" className="space-y-4">
        <TabsList>
          <TabsTrigger value="workspace">Workspace</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="playback">Playback defaults</TabsTrigger>
          <TabsTrigger value="api">API & integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="workspace">
          <Card>
            <CardHeader>
              <CardTitle>Workspace details</CardTitle>
              <CardDescription>
                Visible to teammates and on invoices.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="workspace-name">Workspace name</Label>
                  <Input id="workspace-name" defaultValue="Phoenix Mall" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workspace-domain">Custom domain</Label>
                  <Input id="workspace-domain" defaultValue="signage.phoenixmall.in" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Billing email</Label>
                  <Input id="contact-email" type="email" defaultValue="ops@phoenixmall.in" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input id="timezone" defaultValue="Asia/Kolkata" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="about">About</Label>
                <Textarea
                  id="about"
                  rows={3}
                  defaultValue="Phoenix Mall, Lower Parel — 184 screens across atrium, food court, and luxury wing."
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding">
          <Card>
            <CardHeader>
              <CardTitle>Branding</CardTitle>
              <CardDescription>
                Colors and logos used on player splash, fallback screens, and reports.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Primary color</Label>
                  <div className="flex items-center gap-3 rounded-md border bg-muted/30 px-3 py-2">
                    <span className="h-6 w-6 rounded bg-primary" />
                    <Input className="border-0 bg-transparent" defaultValue="#7c3aed" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Accent color</Label>
                  <div className="flex items-center gap-3 rounded-md border bg-muted/30 px-3 py-2">
                    <span className="h-6 w-6 rounded bg-emerald-500" />
                    <Input className="border-0 bg-transparent" defaultValue="#10b981" />
                  </div>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Palette className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium">Workspace logo</p>
                  <p className="text-xs text-muted-foreground">
                    SVG or PNG · 512×512 recommended
                  </p>
                </div>
                <Button variant="outline" className="ml-auto">
                  Upload
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="playback">
          <Card>
            <CardHeader>
              <CardTitle>Playback defaults</CardTitle>
              <CardDescription>
                Applied when a screen has no playlist assigned.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Default image duration</Label>
                  <Input defaultValue="10s" />
                </div>
                <div className="space-y-2">
                  <Label>Fallback content</Label>
                  <Input defaultValue="Brand Reel Q2" />
                </div>
                <div className="space-y-2">
                  <Label>Offline cache window</Label>
                  <Input defaultValue="24 hours" />
                </div>
                <div className="space-y-2">
                  <Label>Hardware acceleration</Label>
                  <Input defaultValue="Enabled" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>API keys</CardTitle>
              <CardDescription>
                Use these to push content or pull analytics programmatically.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-md border bg-muted/30 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <Key className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Production key</div>
                    <code className="text-xs text-muted-foreground">
                      rb_live_••••••••3f9a
                    </code>
                  </div>
                </div>
                <StatusBadge tone="success">Active</StatusBadge>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-md border bg-muted/30 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <Key className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Read-only analytics</div>
                    <code className="text-xs text-muted-foreground">
                      rb_ro_••••••••a02e
                    </code>
                  </div>
                </div>
                <StatusBadge tone="info">Read-only</StatusBadge>
              </div>
              <Button variant="outline">Generate new key</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
