import { useState } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { Moon, Sun, Monitor, Bell, Shield, CreditCard, User, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const themeOptions = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

const notificationSettings = [
  { id: "email_digest", label: "Email Digest", description: "Daily summary of activity", defaultChecked: true },
  { id: "project_updates", label: "Project Updates", description: "Notified when projects are updated", defaultChecked: true },
  { id: "team_mentions", label: "Team Mentions", description: "When someone mentions you", defaultChecked: true },
  { id: "billing_alerts", label: "Billing Alerts", description: "Payment and subscription alerts", defaultChecked: false },
  { id: "security_alerts", label: "Security Alerts", description: "Suspicious activity alerts", defaultChecked: true },
  { id: "marketing", label: "Marketing Emails", description: "Product news and updates", defaultChecked: false },
];

const sidebarSections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "appearance", label: "Appearance", icon: Sun },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("profile");
  const [notifications, setNotifications] = useState<Record<string, boolean>>(
    Object.fromEntries(notificationSettings.map((n) => [n.id, n.defaultChecked]))
  );

  const handleSave = () => {
    toast.success("Settings saved", {
      description: "Your changes have been applied.",
    });
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar nav */}
        <aside className="lg:w-52 shrink-0">
          <nav className="space-y-1">
            {sidebarSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150",
                  activeSection === section.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <section.icon className="h-4 w-4 shrink-0" />
                {section.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Profile */}
          {activeSection === "profile" && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Profile Information</CardTitle>
                  <CardDescription>
                    Update your personal details and public profile.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-primary/20 text-primary text-xl font-bold">
                        JD
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" size="sm">
                        Change Photo
                      </Button>
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        JPG, PNG or WebP. Max 2MB.
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name</Label>
                      <Input id="first-name" defaultValue="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input id="last-name" defaultValue="Doe" />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" defaultValue="john@nexus.io" />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="bio">Bio</Label>
                      <textarea
                        id="bio"
                        rows={3}
                        defaultValue="Product lead at Nexus. Building the future of analytics."
                        className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select defaultValue="utc-5">
                        <SelectTrigger id="timezone">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="utc-8">Pacific Time (UTC-8)</SelectItem>
                          <SelectItem value="utc-7">Mountain Time (UTC-7)</SelectItem>
                          <SelectItem value="utc-6">Central Time (UTC-6)</SelectItem>
                          <SelectItem value="utc-5">Eastern Time (UTC-5)</SelectItem>
                          <SelectItem value="utc-3">Brasília Time (UTC-3)</SelectItem>
                          <SelectItem value="utc">UTC</SelectItem>
                          <SelectItem value="utc+1">Central European (UTC+1)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select defaultValue="en">
                        <SelectTrigger id="language">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="pt">Português</SelectItem>
                          <SelectItem value="es">Español</SelectItem>
                          <SelectItem value="fr">Français</SelectItem>
                          <SelectItem value="de">Deutsch</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={handleSave}>Save Changes</Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {/* Appearance */}
          {activeSection === "appearance" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Appearance</CardTitle>
                <CardDescription>
                  Customize how Nexus looks for you.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-sm font-medium">Theme</Label>
                  <p className="mt-0.5 text-xs text-muted-foreground mb-3">
                    Select your preferred color theme.
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {themeOptions.map((option) => {
                      const Icon = option.icon;
                      const isSelected = theme === option.value;
                      return (
                        <button
                          key={option.value}
                          onClick={() => setTheme(option.value)}
                          className={cn(
                            "flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-sm font-medium transition-all duration-150",
                            isSelected
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-border hover:border-muted-foreground/30 text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <Icon className="h-5 w-5" />
                          {option.label}
                          {isSelected && (
                            <Badge variant="purple" className="text-[10px] h-4 px-1.5">
                              Active
                            </Badge>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="text-sm font-medium">Accent Color</Label>
                  <p className="mt-0.5 text-xs text-muted-foreground mb-3">
                    Choose your primary accent color.
                  </p>
                  <div className="flex gap-3">
                    {[
                      { color: "bg-violet-500", label: "Violet" },
                      { color: "bg-blue-500", label: "Blue" },
                      { color: "bg-emerald-500", label: "Emerald" },
                      { color: "bg-rose-500", label: "Rose" },
                      { color: "bg-amber-500", label: "Amber" },
                    ].map((c) => (
                      <button
                        key={c.label}
                        title={c.label}
                        className={cn(
                          "h-8 w-8 rounded-full ring-2 ring-offset-2 ring-offset-background transition-all",
                          c.color,
                          c.label === "Violet"
                            ? "ring-primary"
                            : "ring-transparent hover:ring-muted-foreground/30"
                        )}
                      />
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Compact Mode</p>
                    <p className="text-xs text-muted-foreground">
                      Reduce spacing for a denser layout
                    </p>
                  </div>
                  <Switch />
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSave}>Save Preferences</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notifications */}
          {activeSection === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Notifications</CardTitle>
                <CardDescription>
                  Manage how and when you receive notifications.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {notificationSettings.map((setting, i) => (
                  <div key={setting.id}>
                    <div className="flex items-center justify-between py-1">
                      <div>
                        <p className="text-sm font-medium">{setting.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {setting.description}
                        </p>
                      </div>
                      <Switch
                        checked={notifications[setting.id]}
                        onCheckedChange={(checked) =>
                          setNotifications((prev) => ({
                            ...prev,
                            [setting.id]: checked,
                          }))
                        }
                      />
                    </div>
                    {i < notificationSettings.length - 1 && (
                      <Separator className="mt-3" />
                    )}
                  </div>
                ))}
                <div className="flex justify-end pt-2">
                  <Button onClick={handleSave}>Save Notifications</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security */}
          {activeSection === "security" && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Password</CardTitle>
                  <CardDescription>
                    Change your password or enable two-factor authentication.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input
                      id="current-password"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input
                        id="new-password"
                        type="password"
                        placeholder="••••••••"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={handleSave}>Update Password</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Two-Factor Authentication</CardTitle>
                  <CardDescription>
                    Add an extra layer of security to your account.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Authenticator App</p>
                    <p className="text-xs text-muted-foreground">
                      Use Google Authenticator or similar
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-xs">Not enabled</Badge>
                    <Button variant="outline" size="sm">
                      Enable 2FA
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Billing */}
          {activeSection === "billing" && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Current Plan</CardTitle>
                  <CardDescription>
                    You're on the Free plan. Upgrade for more features.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-sm">Free Plan</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Up to 5 projects · 3 team members
                        </p>
                      </div>
                      <Badge variant="purple">Active</Badge>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      {
                        name: "Pro",
                        price: "$29/mo",
                        features: ["Unlimited projects", "10 team members", "Advanced analytics"],
                        highlight: false,
                      },
                      {
                        name: "Enterprise",
                        price: "$99/mo",
                        features: ["Everything in Pro", "Unlimited team", "Priority support"],
                        highlight: true,
                      },
                    ].map((plan) => (
                      <div
                        key={plan.name}
                        className={cn(
                          "rounded-xl border p-4 space-y-3",
                          plan.highlight
                            ? "border-primary bg-primary/5"
                            : "border-border"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-sm">{plan.name}</p>
                          {plan.highlight && (
                            <Badge variant="purple" className="text-[10px]">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <p className="text-xl font-bold">{plan.price}</p>
                        <ul className="space-y-1.5">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span className="h-1 w-1 rounded-full bg-primary" />
                              {f}
                            </li>
                          ))}
                        </ul>
                        <Button
                          variant={plan.highlight ? "default" : "outline"}
                          size="sm"
                          className="w-full"
                        >
                          Upgrade to {plan.name}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
