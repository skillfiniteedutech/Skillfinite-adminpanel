"use client"

import { useState, useEffect } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { api } from "@/lib/api"

interface AdminUser {
    _id: string
    name: string
    email: string
    role: string
}

interface EditAdminDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    admin: AdminUser | null
    onAdminUpdated: () => void
}

export function EditAdminDialog({ open, onOpenChange, admin, onAdminUpdated }: EditAdminDialogProps) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "admin",
    })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (admin) {
            setFormData({
                name: admin.name,
                email: admin.email,
                role: admin.role,
            })
        }
    }, [admin])

    const handleSubmit = async () => {
        if (!admin) return

        try {
            setIsLoading(true)
            setError(null)

            const response = await api.put(`/auth/users/${admin._id}`, {
                name: formData.name,
                email: formData.email,
                role: formData.role,
            })

            if (!response.ok) {
                throw new Error("Failed to update admin")
            }

            onAdminUpdated()
            onOpenChange(false)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update admin")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Admin User</DialogTitle>
                    <DialogDescription>Update admin details and permissions</DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                            <SelectTrigger id="role">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="instructor">Instructor</SelectItem>
                                <SelectItem value="student">Student</SelectItem>
                            </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                            Changing the role will move the user to the corresponding list.
                        </p>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
                        Cancel
                    </Button>
                    <Button onClick={handleSubmit} disabled={isLoading}>
                        {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
