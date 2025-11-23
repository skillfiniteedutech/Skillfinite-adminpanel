"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Edit2, Trash2, Search, Filter, Users } from "lucide-react"
import { CourseEditDialog } from "./course-edit-dialog"
import { CourseDeleteDialog } from "./course-delete-dialog"
import { api } from "@/lib/api"

interface Course {
  _id?: string
  id: string
  title: string
  subtitle?: string
  description?: string
  instructor?: string
  instructorId?: string
  category?: string
  level?: "beginner" | "intermediate" | "advanced" | string
  status?: "published" | "draft" | "archived" | string
  price?: number
  currency?: string
  thumbnail?: string
  enrolledStudents?: number
  maxCapacity?: number
  rating?: number
  createdAt?: string
  createdDate?: string
  paid?: boolean
  free?: boolean
}

export function CoursesList() {
  const [courses, setCourses] = useState<Course[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [deletingCourse, setDeletingCourse] = useState<Course | null>(null)

  // Fetch courses from API
  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await api.get("/courses")

      if (!response.ok) {
        throw new Error("Failed to fetch courses")
      }

      const data = await response.json()
      // Handle both response formats
      const coursesData = data.success ? data.data.courses : data
      setCourses(coursesData)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load courses")
      console.error("Error fetching courses:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (course.instructor && course.instructor.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (course.category && course.category.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleUpdateCourse = async (updatedCourse: Course) => {
    try {
      const courseId = updatedCourse._id || updatedCourse.id
      const response = await api.put(`/courses/${courseId}`, {
        title: updatedCourse.title,
        description: updatedCourse.description,
        category: updatedCourse.category,
        level: updatedCourse.level,
      })

      if (!response.ok) {
        throw new Error("Failed to update course")
      }

      // Refresh the list
      await fetchCourses()
    } catch (err) {
      console.error("Error updating course:", err)
      alert("Failed to update course")
    }
  }

  const handleDeleteCourse = async (courseId: string) => {
    try {
      const response = await api.delete(`/courses/${courseId}`)

      if (!response.ok) {
        throw new Error("Failed to delete course")
      }

      // Refresh the list
      await fetchCourses()
    } catch (err) {
      console.error("Error deleting course:", err)
      alert("Failed to delete course")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "draft":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "archived":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getLevelColor = (level: string) => {
    switch (level?.toLowerCase()) {
      case "beginner":
        return "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300"
      case "intermediate":
        return "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300"
      case "advanced":
        return "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300"
      default:
        return "bg-gray-50 text-gray-700"
    }
  }

  return (
    <>
      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Published Courses</CardTitle>
            <div className="flex gap-2">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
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
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading courses...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500">{error}</p>
              <Button onClick={fetchCourses} className="mt-4">Retry</Button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Course Title</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground">Price</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground">Level</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCourses.map((course) => {
                      const courseId = course._id || course.id
                      const status = course.status || "draft"
                      const level = course.level || "beginner"
                      const price = course.free ? "Free" : course.price ? `₹${course.price}` : "N/A"

                      return (
                        <tr key={courseId} className="border-b border-border hover:bg-card/50 transition-colors">
                          <td className="py-4 px-4">
                            <p className="font-medium text-foreground">{course.title}</p>
                            {course.subtitle && (
                              <p className="text-xs text-muted-foreground">{course.subtitle}</p>
                            )}
                          </td>
                          <td className="py-4 px-4 text-muted-foreground">{course.category || "Uncategorized"}</td>
                          <td className="py-4 px-4 text-center">
                            <span className={`font-medium ${course.free ? "text-green-600" : "text-foreground"}`}>
                              {price}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(level)}`}
                            >
                              {level.charAt(0).toUpperCase() + level.slice(1)}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}
                            >
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <div className="flex gap-2 justify-center">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => setEditingCourse(course)}
                              >
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:text-destructive"
                                onClick={() => setDeletingCourse(course)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {filteredCourses.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No courses found</p>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {editingCourse && (
        <CourseEditDialog
          course={editingCourse}
          onSave={(updatedCourse) => {
            handleUpdateCourse(updatedCourse)
            setEditingCourse(null)
          }}
          onClose={() => setEditingCourse(null)}
        />
      )}

      {deletingCourse && (
        <CourseDeleteDialog
          course={deletingCourse}
          onConfirm={() => {
            const courseId = deletingCourse._id || deletingCourse.id
            if (courseId) {
              handleDeleteCourse(courseId)
            }
            setDeletingCourse(null)
          }}
          onCancel={() => setDeletingCourse(null)}
        />
      )}
    </>
  )
}
