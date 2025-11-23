"use client"

import { useState, useEffect } from "react"
import { CoursesList } from "@/components/admin/courses/courses-list"
import { AddCourseDialog } from "@/components/admin/courses/add-course-dialog"
import { TableSkeleton } from "@/components/admin/skeletons/table-skeleton"
import { Button } from "@/components/ui/button"
import { Plus, Download } from "lucide-react"

export default function CoursesPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const handleCourseAdded = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Courses Management</h1>
          <p className="text-muted-foreground mt-2">Manage and organize all available courses</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Course
          </Button>
        </div>
      </div>

      {/* Courses List */}
      {isLoading ? <TableSkeleton /> : <CoursesList key={refreshKey} />}

      {/* Add Course Dialog */}
      <AddCourseDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onCourseAdded={handleCourseAdded}
      />
    </div>
  )
}
