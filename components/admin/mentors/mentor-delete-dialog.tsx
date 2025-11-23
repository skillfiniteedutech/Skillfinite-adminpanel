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

interface Mentor {
  _id?: string
  id?: string
  name: string
  email: string
  role?: string
  expertise?: string
  coursesTeaching?: number
  studentsImpacted?: number
  rating?: number
  status?: "active" | "inactive" | "on-leave"
  joinDate?: string
  createdAt?: string
  provider?: string
}

interface MentorDeleteDialogProps {
  mentor: Mentor
  onConfirm: () => void
  onCancel: () => void
}

export function MentorDeleteDialog({ mentor, onConfirm, onCancel }: MentorDeleteDialogProps) {
  return (
    <AlertDialog open onOpenChange={(open) => !open && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Mentor</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete <span className="font-semibold text-foreground">{mentor.name}</span>? This
            action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="my-4 p-4 bg-destructive/10 rounded-lg space-y-2">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold">Email:</span> {mentor.email}
          </p>
          {mentor.expertise && (
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold">Expertise:</span> {mentor.expertise}
            </p>
          )}
          {mentor.coursesTeaching !== undefined && (
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold">Teaching:</span> {mentor.coursesTeaching} courses
            </p>
          )}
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
