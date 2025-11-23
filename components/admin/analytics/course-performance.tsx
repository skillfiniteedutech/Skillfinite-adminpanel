"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import { api } from "@/lib/api"
import { TrendingUp } from "lucide-react"

interface TopCourse {
  courseId: string
  courseTitle: string
  enrollmentCount: number
}

export function CoursePerformance() {
  const [chartData, setChartData] = useState<Array<{ name: string; enrollments: number }>>([])
  const [isLoading, setIsLoading] = useState(true)
  const [totalEnrollments, setTotalEnrollments] = useState(0)

  useEffect(() => {
    fetchCourseData()
  }, [])

  const fetchCourseData = async () => {
    try {
      setIsLoading(true)
      const response = await api.get("/dashboard/stats")

      if (!response.ok) {
        throw new Error("Failed to fetch course data")
      }

      const data = await response.json()
      const topCourses: TopCourse[] = data.data.topCourses || []

      // Convert to chart format
      const formatted = topCourses.map(course => ({
        name: course.courseTitle.length > 20
          ? course.courseTitle.substring(0, 20) + "..."
          : course.courseTitle,
        enrollments: course.enrollmentCount
      }))

      const total = topCourses.reduce((sum, course) => sum + course.enrollmentCount, 0)
      setTotalEnrollments(total)
      setChartData(formatted)
    } catch (err) {
      console.error("Error fetching course data:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Top Performing Courses</CardTitle>
            <CardDescription>Courses with highest enrollment numbers</CardDescription>
          </div>
          {totalEnrollments > 0 && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="font-medium">{totalEnrollments} total</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center">
            <p className="text-muted-foreground">Loading chart data...</p>
          </div>
        ) : chartData.length === 0 ? (
          <div className="h-[300px] flex items-center justify-center">
            <p className="text-muted-foreground">No course data available</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="name"
                className="text-xs"
                stroke="hsl(var(--muted-foreground))"
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                className="text-xs"
                stroke="hsl(var(--muted-foreground))"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Bar
                dataKey="enrollments"
                fill="hsl(var(--primary))"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
