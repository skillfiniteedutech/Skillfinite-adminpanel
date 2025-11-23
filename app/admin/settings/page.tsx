"use client"

import { useState, useEffect } from "react"
import { UserManagement } from "@/components/admin/settings/user-management"
import { RolesAndPermissions } from "@/components/admin/settings/roles-and-permissions"
import { SystemSettings } from "@/components/admin/settings/system-settings"
import { SettingsSkeleton } from "@/components/admin/skeletons/settings-skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage users, roles, permissions, and system configuration</p>
      </div>

      {isLoading ? (
        <SettingsSkeleton />
      ) : (
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6 mt-6">
            <UserManagement />
          </TabsContent>

          <TabsContent value="roles" className="space-y-6 mt-6">
            <RolesAndPermissions />
          </TabsContent>

          <TabsContent value="system" className="space-y-6 mt-6">
            <SystemSettings />
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
