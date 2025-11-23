"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { api } from "@/lib/api"
import { Users, UserCheck, Shield, Activity } from "lucide-react"

interface RecentActivity {
  id: string
  action: string
  title: string
  description: string
  actorName: string
  createdAt: string
  status: string
}

export function StudentDemographics() {
  const [activities, setActivities] = useState<RecentActivity[]>([])
  const [userStats, setUserStats] = useState({ students: 0, instructors: 0, admins: 0 })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setIsLoading(true)
      const response = await api.get("/dashboard/stats")

      if (!response.ok) {
        throw new Error("Failed to fetch data")
      }

      const data = await response.json()
      setActivities(data.data.recentActivities || [])
      setUserStats({
        students: data.data.users.students,
        instructors: data.data.users.instructors,
        admins: data.data.users.admins
      })
    } catch (err) {
      console.error("Error fetching data:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  const getActivityIcon = (action: string) => {
    if (action.includes("login") || action.includes("Login")) return "🔐"
    if (action.includes("register") || action.includes("Register")) return "✨"
    if (action.includes("course") || action.includes("Course")) return "📚"
    if (action.includes("payment") || action.includes("Payment")) return "💳"
    return "📌"
  }

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "success":
        return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      case "failed":
      case "error":
        return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
      default:
        return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* User Distribution */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>User Distribution</CardTitle>
          <CardDescription>Breakdown of users by role</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-muted rounded-lg animate-pulse">
                  <div className="h-4 w-24 bg-muted-foreground/20 rounded" />
                  <div className="h-6 w-16 bg-muted-foreground/20 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Students</p>
                    <p className="text-xs text-muted-foreground">Active learners</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {userStats.students.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                    <UserCheck className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Instructors</p>
                    <p className="text-xs text-muted-foreground">Course creators</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {userStats.instructors.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                    <Shield className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Admins</p>
                    <p className="text-xs text-muted-foreground">System managers</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {userStats.admins.toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Latest system activities</CardDescription>
            </div>
            <Activity className="h-5 w-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-muted rounded-lg animate-pulse">
                  <div className="h-8 w-8 bg-muted-foreground/20 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 bg-muted-foreground/20 rounded" />
                    <div className="h-3 w-1/2 bg-muted-foreground/20 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : activities.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No recent activities</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 bg-muted/50 hover:bg-muted rounded-lg transition-colors"
                >
                  <div className="text-2xl">{getActivityIcon(activity.action)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-sm text-foreground truncate">
                        {activity.title || activity.action}
                      </p>
                      {activity.status && (
                        <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${getStatusColor(activity.status)}`}>
                          {activity.status}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity.description || `by ${activity.actorName}`}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDate(activity.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
