"use client"

import { useState, useEffect } from "react"
import { NotificationsList } from "@/components/admin/notifications/notifications-list"
import { SendNotificationDialog } from "@/components/admin/notifications/send-notification-dialog"
import { NotificationsSkeleton } from "@/components/admin/skeletons/notifications-skeleton"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

export default function NotificationsPage() {
  const [isSendDialogOpen, setIsSendDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Notifications</h1>
          <p className="text-muted-foreground mt-2">Send and manage system notifications</p>
        </div>
        <Button onClick={() => setIsSendDialogOpen(true)} className="gap-2">
          <Mail className="w-4 h-4" />
          Send Notification
        </Button>
      </div>

      {/* Notifications List */}
      {isLoading ? <NotificationsSkeleton /> : <NotificationsList />}

      {/* Send Notification Dialog */}
      <SendNotificationDialog open={isSendDialogOpen} onOpenChange={setIsSendDialogOpen} />
    </div>
  )
}
