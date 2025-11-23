"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface Course {
  id: string
  title: string
  instructor: string
  category: string
  enrolledStudents: number
  maxCapacity: number
  level: "beginner" | "intermediate" | "advanced"
  rating: number
  status: "published" | "draft" | "archived"
  createdDate: string
}

interface CourseDeleteDialogProps {
  course: Course
  onConfirm: () => void
  onCancel: () => void
}

export function CourseDeleteDialog({ course, onConfirm, onCancel }: CourseDeleteDialogProps) {
  return (
    <AlertDialog open onOpenChange={(open) => !open && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Course</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete <span className="font-semibold text-foreground">{course.title}</span>? This
            action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="my-4 p-4 bg-destructive/10 rounded-lg space-y-2">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold">Instructor:</span> {course.instructor}
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold">Enrolled Students:</span> {course.enrolledStudents}
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold">Status:</span> {course.status}
          </p>
        </div>
        <div className="flex gap-2 justify-end">
          <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="bg-destructive hover:bg-destructive/90">
            Delete
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
