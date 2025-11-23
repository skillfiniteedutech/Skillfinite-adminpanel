"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus } from "lucide-react"

interface Role {
  id: string
  name: string
  permissions: {
    name: string
    granted: boolean
  }[]
}

const roles: Role[] = [
  {
    id: "1",
    name: "Super Admin",
    permissions: [
      { name: "View Dashboard", granted: true },
      { name: "Manage Users", granted: true },
      { name: "Manage Courses", granted: true },
      { name: "System Settings", granted: true },
    ],
  },
  {
    id: "2",
    name: "Manager",
    permissions: [
      { name: "View Dashboard", granted: true },
      { name: "Manage Users", granted: true },
      { name: "Manage Courses", granted: true },
      { name: "System Settings", granted: false },
    ],
  },
  {
    id: "3",
    name: "Moderator",
    permissions: [
      { name: "View Dashboard", granted: true },
      { name: "Manage Users", granted: false },
      { name: "Manage Courses", granted: true },
      { name: "System Settings", granted: false },
    ],
  },
]

export function RolesAndPermissions() {
  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create Role
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <Card key={role.id} className="border-border">
            <CardHeader>
              <CardTitle className="text-lg">{role.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {role.permissions.map((perm, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Checkbox checked={perm.granted} disabled />
                    <span className="text-sm text-foreground">{perm.name}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                Edit Role
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
