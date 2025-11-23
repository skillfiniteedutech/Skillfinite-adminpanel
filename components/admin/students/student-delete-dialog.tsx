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

interface Student {
  _id?: string
  id?: string
  name: string
  email: string
  role?: string
  enrollment?: string
  coursesEnrolled?: number
  status?: "active" | "inactive" | "suspended"
  joinDate?: string
  createdAt?: string
  provider?: string
}

interface StudentDeleteDialogProps {
  student: Student
  onConfirm: () => void
  onCancel: () => void
}

export function StudentDeleteDialog({ student, onConfirm, onCancel }: StudentDeleteDialogProps) {
  return (
    <AlertDialog open onOpenChange={(open) => !open && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Student</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete <span className="font-semibold text-foreground">{student.name}</span>? This
            action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="my-4 p-4 bg-destructive/10 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold">Email:</span> {student.email}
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
