"use client"
import { useState, useEffect } from "react"
import { DashboardOverview } from "@/components/admin/dashboard-overview"
import { StatsCards } from "@/components/admin/stats-cards"
import { DashboardSkeleton } from "@/components/admin/skeletons/dashboard-skeleton"
import { Plus, Download, Filter, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { api } from "@/lib/api"

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await api.get("/dashboard/stats")
      if (response.ok) {
        const result = await response.json()
        setData(result.data)
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return isLoading ? (
    <DashboardSkeleton />
  ) : (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-6 sm:p-8 shadow-xl">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Welcome back, Admin</h1>
            <p className="text-blue-100 mt-2 text-sm sm:text-base">
              Here's what's happening with your e-learning platform today
            </p>
          </div>

          <div className="flex gap-2">
            <Button className="bg-white text-blue-600 hover:bg-blue-50 hover:shadow-xl transition-all hover:scale-105 shadow-xl">
              <Plus className="w-4 h-4 mr-1" />
              Quick Add
            </Button>
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 backdrop-blur bg-transparent"
            >
              <Download className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 backdrop-blur bg-transparent"
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              label: "Total Users",
              value: (data?.users?.students + data?.users?.instructors + data?.users?.admins || 0).toLocaleString(),
              trend: "+12%" // Placeholder for now as API might not return total user growth directly
            },
            {
              label: "Active Courses",
              value: (data?.courses?.published || 0).toLocaleString(),
              trend: "+8%"
            },
            {
              label: "Revenue",
              value: `$${(data?.revenue?.total || 0).toLocaleString()}`,
              trend: `${data?.revenue?.growth >= 0 ? '+' : ''}${data?.revenue?.growth || 0}%`
            },
            {
              label: "Enrollments",
              value: (data?.enrollments?.total || 0).toLocaleString(),
              trend: "+5%"
            },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <p className="text-xs text-blue-100">{stat.label}</p>
              <div className="flex items-end gap-2 mt-1">
                <p className="text-lg sm:text-xl font-bold text-white">{stat.value}</p>
                <span className="text-xs text-green-300 flex items-center gap-0.5 mb-0.5">
                  <TrendingUp className="w-3 h-3" />
                  {stat.trend}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <StatsCards data={data} />
      <DashboardOverview data={data} />
    </div>
  )
}
