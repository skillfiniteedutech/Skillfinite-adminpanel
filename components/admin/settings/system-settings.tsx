"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export function SystemSettings() {
  const [settings, setSettings] = useState({
    platformName: "ELearning Hub",
    contactEmail: "support@example.com",
    maintenanceMode: false,
    emailNotifications: true,
    smsNotifications: false,
  })

  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    console.log("[v0] Saving settings:", settings)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <Card className="border-border max-w-2xl">
      <CardHeader>
        <CardTitle>System Configuration</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="platform">Platform Name</Label>
          <Input
            id="platform"
            value={settings.platformName}
            onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Contact Email</Label>
          <Input
            id="email"
            type="email"
            value={settings.contactEmail}
            onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
          />
        </div>

        <div className="space-y-4 pt-6 border-t border-border">
          <h3 className="font-semibold text-foreground">Features</h3>

          <div className="flex items-center gap-3">
            <Checkbox
              id="maintenance"
              checked={settings.maintenanceMode}
              onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked as boolean })}
            />
            <Label htmlFor="maintenance" className="cursor-pointer">
              Enable Maintenance Mode
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="emailNotif"
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked as boolean })}
            />
            <Label htmlFor="emailNotif" className="cursor-pointer">
              Enable Email Notifications
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="smsNotif"
              checked={settings.smsNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, smsNotifications: checked as boolean })}
            />
            <Label htmlFor="smsNotif" className="cursor-pointer">
              Enable SMS Notifications
            </Label>
          </div>
        </div>

        <Button onClick={handleSave} disabled={isSaving} className="w-full">
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>
      </CardContent>
    </Card>
  )
}
