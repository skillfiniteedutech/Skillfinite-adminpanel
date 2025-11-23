"use client"

import { Users, UserCheck, BookOpen, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

const stats = [
  {
    label: "Total Students",
    value: "2,847",
    change: "+12.5%",
    icon: Users,
    color: "from-blue-500 to-blue-600",
    lightBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    label: "Active Mentors",
    value: "124",
    change: "+4.3%",
    icon: UserCheck,
    color: "from-green-500 to-green-600",
    lightBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    label: "Published Courses",
    value: "48",
    change: "+2.1%",
    icon: BookOpen,
    color: "from-purple-500 to-purple-600",
    lightBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    label: "Engagement Rate",
    value: "78.5%",
    change: "+3.2%",
    icon: TrendingUp,
    color: "from-orange-500 to-orange-600",
    lightBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
]

export function StatsCards({ data }: { data: any }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // If data is passed, we don't need to load
    if (data) {
      setIsLoading(false)
    } else {
      const timer = setTimeout(() => setIsLoading(false), 1000)
      return () => clearTimeout(timer)
    }
  }, [data])

  const stats = [
    {
      label: "Total Students",
      value: (data?.users?.students || 0).toLocaleString(),
      change: "+12.5%", // Placeholder
      icon: Users,
      color: "from-blue-500 to-blue-600",
      lightBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Active Mentors",
      value: (data?.users?.instructors || 0).toLocaleString(),
      change: "+4.3%", // Placeholder
      icon: UserCheck,
      color: "from-green-500 to-green-600",
      lightBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      label: "Published Courses",
      value: (data?.courses?.published || 0).toLocaleString(),
      change: "+2.1%", // Placeholder
      icon: BookOpen,
      color: "from-purple-500 to-purple-600",
      lightBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      label: "Engagement Rate",
      value: `${data?.engagement?.rate || 0}%`,
      change: "+3.2%", // Placeholder
      icon: TrendingUp,
      color: "from-orange-500 to-orange-600",
      lightBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
  ]

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="animate-pulse space-y-4">
              <div className="flex items-center justify-between">
                <div className="h-4 w-24 bg-gray-200 rounded"></div>
                <div className="h-10 w-10 bg-gray-200 rounded-xl"></div>
              </div>
              <div className="h-8 w-20 bg-gray-200 rounded"></div>
              <div className="h-3 w-16 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card className="border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white overflow-hidden group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <CardTitle className="text-sm font-semibold text-gray-700">{stat.label}</CardTitle>
                <div
                  className={`p-3 rounded-xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                    <p className="text-sm text-green-600 font-semibold">{stat.change}</p>
                    <p className="text-xs text-gray-500 ml-1">from last month</p>
                  </div>
                </div>
              </CardContent>
              <div
                className={`h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${stat.color}`}
              ></div>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}
