"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"
import { api } from "@/lib/api"

interface AdminUser {
    _id: string
    name: string
}

interface DeleteAdminDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    admin: AdminUser | null
    onAdminDeleted: () => void
}

export function DeleteAdminDialog({ open, onOpenChange, admin, onAdminDeleted }: DeleteAdminDialogProps) {
    const [isLoading, setIsLoading] = useState(false)

    const handleDelete = async () => {
        if (!admin) return

        try {
            setIsLoading(true)
            const response = await api.delete(`/auth/users/${admin._id}`)

            if (!response.ok) {
                throw new Error("Failed to delete admin")
            }

            onAdminDeleted()
            onOpenChange(false)
        } catch (error) {
            console.error("Failed to delete admin:", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-full bg-red-100 text-red-600">
                            <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div>
                            <DialogTitle>Delete Admin User</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to delete {admin?.name}? This action cannot be undone.
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
                        Cancel
                    </Button>
                    <Button variant="destructive" onClick={handleDelete} disabled={isLoading}>
                        {isLoading ? "Deleting..." : "Delete Admin"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
