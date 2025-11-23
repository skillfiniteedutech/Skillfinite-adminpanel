"use client"

import { useState, useEffect } from "react"
import { StudentsList } from "@/components/admin/students/students-list"
import { AddStudentDialog } from "@/components/admin/students/add-student-dialog"
import { TableSkeleton } from "@/components/admin/skeletons/table-skeleton"
import { Button } from "@/components/ui/button"
import { Plus, Download } from "lucide-react"

export default function StudentsPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const handleStudentAdded = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Students Management</h1>
          <p className="text-muted-foreground mt-2">Manage and view all enrolled students</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Students List */}
      {isLoading ? <TableSkeleton /> : <StudentsList key={refreshKey} />}

      {/* Add Student Dialog */}
      <AddStudentDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onStudentAdded={handleStudentAdded}
      />
    </div>
  )
}
