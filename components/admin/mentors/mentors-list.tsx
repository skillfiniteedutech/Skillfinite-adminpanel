"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Edit2, Trash2, Search, Filter, Award } from "lucide-react"
import { MentorEditDialog } from "./mentor-edit-dialog"
import { MentorDeleteDialog } from "./mentor-delete-dialog"
import { api } from "@/lib/api"

interface Mentor {
  _id: string
  id?: string
  name: string
  email: string
  role: string
  createdAt?: string
  lastLogin?: string
  provider?: string
  isEmailVerified?: boolean
  expertise?: string
  coursesTeaching?: number
  studentsImpacted?: number
  rating?: number
  status?: "active" | "inactive" | "on-leave"
}

export function MentorsList() {
  const [mentors, setMentors] = useState<Mentor[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [editingMentor, setEditingMentor] = useState<Mentor | null>(null)
  const [deletingMentor, setDeletingMentor] = useState<Mentor | null>(null)

  // Fetch instructors from API
  useEffect(() => {
    fetchMentors()
  }, [])

  const fetchMentors = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await api.get("/auth/instructors")

      if (!response.ok) {
        throw new Error("Failed to fetch instructors")
      }

      const data = await response.json()
      setMentors(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load instructors")
      console.error("Error fetching instructors:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredMentors = mentors.filter(
    (mentor) =>
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (mentor.expertise && mentor.expertise.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleUpdateMentor = async (updatedMentor: Mentor) => {
    try {
      const mentorId = updatedMentor._id || updatedMentor.id
      const response = await api.put(`/auth/instructors/${mentorId}`, {
        name: updatedMentor.name,
        email: updatedMentor.email,
        role: updatedMentor.role,
      })

      if (!response.ok) {
        throw new Error("Failed to update instructor")
      }

      // Refresh the list
      await fetchMentors()
    } catch (err) {
      console.error("Error updating instructor:", err)
      alert("Failed to update instructor")
    }
  }

  const handleDeleteMentor = async (mentorId: string) => {
    try {
      const response = await api.delete(`/auth/instructors/${mentorId}`)

      if (!response.ok) {
        throw new Error("Failed to delete instructor")
      }

      // Refresh the list
      await fetchMentors()
    } catch (err) {
      console.error("Error deleting instructor:", err)
      alert("Failed to delete instructor")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "inactive":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
      case "on-leave":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <>
      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Registered Mentors</CardTitle>
            <div className="flex gap-2">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or expertise..."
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
              <p className="text-muted-foreground">Loading instructors...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500">{error}</p>
              <Button onClick={fetchMentors} className="mt-4">Retry</Button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground">Provider</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground">Join Date</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
                      <th className="text-center py-3 px-4 font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMentors.map((mentor) => {
                      const mentorId = mentor._id || mentor.id || ""
                      const joinDate = mentor.createdAt
                        ? new Date(mentor.createdAt).toLocaleDateString()
                        : "N/A"
                      const status = mentor.status || "active"

                      return (
                        <tr key={mentorId} className="border-b border-border hover:bg-card/50 transition-colors">
                          <td className="py-4 px-4">
                            <p className="font-medium text-foreground">{mentor.name}</p>
                          </td>
                          <td className="py-4 px-4">
                            <p className="text-xs text-muted-foreground">{mentor.email}</p>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium capitalize">
                              {mentor.provider || "local"}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center text-muted-foreground">{joinDate}</td>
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
                                onClick={() => setEditingMentor(mentor)}
                              >
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:text-destructive"
                                onClick={() => setDeletingMentor(mentor)}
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

              {filteredMentors.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No mentors found</p>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {editingMentor && (
        <MentorEditDialog
          mentor={editingMentor}
          onSave={(updatedMentor: any) => {
            handleUpdateMentor(updatedMentor as Mentor)
            setEditingMentor(null)
          }}
          onClose={() => setEditingMentor(null)}
        />
      )}

      {deletingMentor && (
        <MentorDeleteDialog
          mentor={deletingMentor}
          onConfirm={() => {
            const mentorId = deletingMentor._id || deletingMentor.id || ""
            if (mentorId) {
              handleDeleteMentor(mentorId)
            }
            setDeletingMentor(null)
          }}
          onCancel={() => setDeletingMentor(null)}
        />
      )}
    </>
  )
}
