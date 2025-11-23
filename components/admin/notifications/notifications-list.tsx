"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Search, Filter, CheckCircle2, AlertCircle, Info, Clock } from "lucide-react"
import { api } from "@/lib/api"

interface Activity {
  id: string
  action: string
  title: string
  description: string
  actorName: string
  createdAt: string
  status: string
}

export function NotificationsList() {
  const [notifications, setNotifications] = useState<Activity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    fetchActivities()
  }, [])

  const fetchActivities = async () => {
    try {
      setIsLoading(true)
      const response = await api.get("/dashboard/stats")

      if (!response.ok) {
        throw new Error("Failed to fetch activities")
      }

      const data = await response.json()
      setNotifications(data.data.recentActivities || [])
    } catch (err) {
      console.error("Error fetching activities:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredNotifications = notifications.filter(
    (notif) =>
      (notif.title && notif.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (notif.description && notif.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (notif.action && notif.action.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const getTypeIcon = (action: string, status: string) => {
    if (status === "failed" || status === "error") {
      return <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
    }

    if (action.includes("login") || action.includes("Login")) {
      return <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
    }

    if (action.includes("register") || action.includes("Register")) {
      return <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
    }

    if (action.includes("payment") || action.includes("Payment")) {
      return <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
    }

    return <Info className="w-5 h-5 text-gray-600 dark:text-gray-400" />
  }

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "success":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "failed":
      case "error":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>System Activities & Notifications</CardTitle>
          <div className="flex gap-2">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search activities..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4 border border-border rounded-lg animate-pulse">
                <div className="w-10 h-10 bg-muted rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 bg-muted rounded" />
                  <div className="h-3 w-1/2 bg-muted rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                className="flex items-start gap-4 p-4 border border-border rounded-lg hover:bg-card/50 transition-colors"
              >
                <div className="mt-1">{getTypeIcon(notif.action, notif.status)}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-foreground">{notif.title || notif.action}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {notif.description || `Action performed by ${notif.actorName}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-3 text-xs">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {formatDate(notif.createdAt)}
                    </span>
                    <span className="text-muted-foreground">User: {notif.actorName}</span>
                    <span className={`px-2 py-1 rounded-full font-medium ${getStatusColor(notif.status)}`}>
                      {notif.status ? (notif.status.charAt(0).toUpperCase() + notif.status.slice(1)) : "Unknown"}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {filteredNotifications.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No activities found</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
