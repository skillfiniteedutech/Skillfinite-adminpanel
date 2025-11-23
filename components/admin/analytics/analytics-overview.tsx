"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, DollarSign, TrendingUp, GraduationCap, Activity } from "lucide-react"
import { api } from "@/lib/api"

interface DashboardStats {
  users: {
    total: number
    students: number
    instructors: number
    admins: number
    studentGrowth: string
  }
  courses: {
    total: number
    published: number
    draft: number
  }
  revenue: {
    total: number
    today: number
    thisMonth: number
    growth: string
  }
  enrollments: {
    total: number
    monthlyTrend: Array<{
      year: number
      month: number
      count: number
    }>
  }
  topCourses: Array<{
    courseId: string
    courseTitle: string
    enrollmentCount: number
  }>
  recentActivities: Array<{
    id: string
    action: string
    title: string
    description: string
    actorName: string
    createdAt: string
    status: string
  }>
}

export function AnalyticsOverview() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await api.get("/dashboard/stats")

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard statistics")
      }

      const data = await response.json()
      setStats(data.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load statistics")
      console.error("Error fetching dashboard stats:", err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 w-24 bg-muted rounded" />
              <div className="h-4 w-4 bg-muted rounded" />
            </CardHeader>
            <CardContent>
              <div className="h-8 w-32 bg-muted rounded mb-2" />
              <div className="h-3 w-40 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchDashboardStats}
            className="mt-4 text-sm text-red-700 underline"
          >
            Retry
          </button>
        </CardContent>
      </Card>
    )
  }

  if (!stats) return null

  const statCards = [
    {
      title: "Total Students",
      value: stats.users.students.toLocaleString(),
      change: `+${stats.users.studentGrowth}%`,
      changeType: parseFloat(stats.users.studentGrowth) >= 0 ? "positive" : "negative",
      icon: Users,
      description: "from last month",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Courses",
      value: stats.courses.total.toLocaleString(),
      change: `${stats.courses.published} published`,
      changeType: "neutral",
      icon: BookOpen,
      description: `${stats.courses.draft} in draft`,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Total Revenue",
      value: `₹${stats.revenue.total.toLocaleString()}`,
      change: `+${stats.revenue.growth}%`,
      changeType: parseFloat(stats.revenue.growth) >= 0 ? "positive" : "negative",
      icon: DollarSign,
      description: "from last month",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Total Enrollments",
      value: stats.enrollments.total.toLocaleString(),
      change: `${stats.topCourses.length} top courses`,
      changeType: "neutral",
      icon: GraduationCap,
      description: "across all courses",
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="border-border hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center gap-2 mt-1">
                <p
                  className={`text-xs font-medium ${stat.changeType === "positive"
                      ? "text-green-600"
                      : stat.changeType === "negative"
                        ? "text-red-600"
                        : "text-muted-foreground"
                    }`}
                >
                  {stat.change}
                </p>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
