"use client"

import { useState, useEffect } from "react"
import { AnalyticsOverview } from "@/components/admin/analytics/analytics-overview"
import { EngagementMetrics } from "@/components/admin/analytics/engagement-metrics"
import { CoursePerformance } from "@/components/admin/analytics/course-performance"
import { StudentDemographics } from "@/components/admin/analytics/student-demographics"
import { AnalyticsSkeleton } from "@/components/admin/skeletons/analytics-skeleton"
import { Button } from "@/components/ui/button"
import { Calendar, Download } from "lucide-react"

export default function AnalyticsPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  return isLoading ? (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Analytics & Insights</h1>
          <p className="text-muted-foreground mt-2">Comprehensive analytics and performance metrics</p>
        </div>
      </div>
      <AnalyticsSkeleton />
    </div>
  ) : (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Analytics & Insights</h1>
          <p className="text-muted-foreground mt-2">Comprehensive analytics and performance metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Calendar className="w-4 h-4" />
            Date Range
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Analytics Overview */}
      <AnalyticsOverview />

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EngagementMetrics />
        <CoursePerformance />
      </div>

      {/* Student Demographics */}
      <StudentDemographics />
    </div>
  )
}
