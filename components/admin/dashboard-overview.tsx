"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { Clock, TrendingUp, ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"

export function DashboardOverview({ data }: { data: any }) {
  const [enrollmentData, setEnrollmentData] = useState<any[]>([])
  const [courseData, setCourseData] = useState<any[]>([])
  const [activities, setActivities] = useState<any[]>([])

  useEffect(() => {
    if (data) {
      // Process enrollment trend
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      const trend = data.enrollments?.monthlyTrend?.map((item: any) => ({
        month: months[item.month - 1],
        students: item.count,
        mentors: Math.floor(item.count * 0.1) // Mock mentor data for now as API doesn't provide it per month
      })) || []

      // Fill in missing months or just use what we have. For now, using what we have.
      // If empty, provide some placeholder to avoid empty chart
      if (trend.length === 0) {
        setEnrollmentData([
          { month: "Jan", students: 0, mentors: 0 },
          { month: "Feb", students: 0, mentors: 0 },
        ])
      } else {
        setEnrollmentData(trend)
      }

      // Process top courses
      const top = data.topCourses?.map((course: any) => ({
        name: course.courseTitle,
        students: course.enrollmentCount
      })) || []
      setCourseData(top)

      // Process recent activities
      setActivities(data.recentActivities || [])
    }
  }, [data])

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

  const getActivityType = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'success': return 'success'
      case 'failed': return 'error'
      case 'pending': return 'warning'
      default: return 'info'
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <Card className="border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                Enrollment Trend
              </CardTitle>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Last 6 months
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="students"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Students"
                  dot={{ fill: "#3b82f6", r: 5, strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 7 }}
                />
                <Line
                  type="monotone"
                  dataKey="mentors"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="Mentors"
                  dot={{ fill: "#10b981", r: 5, strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-600 animate-pulse" />
                Top Courses by Enrollment
              </CardTitle>
              <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                View All
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={courseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Bar dataKey="students" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="lg:col-span-2"
      >
        <Card className="border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {activities.length === 0 ? (
                <div className="text-center py-4 text-gray-500">No recent activities</div>
              ) : (
                activities.map((activity: any, idx: number) => {
                  const type = getActivityType(activity.status)
                  return (
                    <motion.div
                      key={activity.id || idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex items-center justify-between py-4 px-4 rounded-xl hover:bg-gray-50 transition-all duration-200 group cursor-pointer border border-transparent hover:border-gray-200"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-2.5 h-2.5 rounded-full ${type === "success"
                            ? "bg-green-500"
                            : type === "info"
                              ? "bg-blue-500"
                              : type === "warning"
                                ? "bg-orange-500"
                                : "bg-red-500"
                            } group-hover:scale-150 transition-transform`}
                        />
                        <div>
                          <p className="font-semibold text-gray-900">{activity.title || activity.action}</p>
                          <p className="text-sm text-gray-500">{activity.actorName}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400 font-mono">{formatDate(activity.createdAt)}</p>
                    </motion.div>
                  )
                })
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
