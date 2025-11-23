"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Edit2, Trash2, Search, Filter, Download, Plus } from "lucide-react"
import { StudentEditDialog } from "./student-edit-dialog"
import { StudentDeleteDialog } from "./student-delete-dialog"
import { motion } from "framer-motion"
import { api } from "@/lib/api"

interface Student {
  _id?: string
  id?: string
  name: string
  email: string
  role?: string
  createdAt?: string
  lastLogin?: string
  provider?: string
  isEmailVerified?: boolean
  coursesEnrolled?: number
  status?: "active" | "inactive" | "suspended"
  joinDate?: string
}

export function StudentsList() {
  const [students, setStudents] = useState<Student[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [editingStudent, setEditingStudent] = useState<Student | null>(null)
  const [deletingStudent, setDeletingStudent] = useState<Student | null>(null)

  // Fetch students from API
  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await api.get("/auth/students")

      if (!response.ok) {
        throw new Error("Failed to fetch students")
      }

      const data = await response.json()
      setStudents(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load students")
      console.error("Error fetching students:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleUpdateStudent = async (updatedStudent: Student) => {
    try {
      const studentId = updatedStudent._id || updatedStudent.id
      const response = await api.put(`/auth/students/${studentId}`, {
        name: updatedStudent.name,
        email: updatedStudent.email,
        role: updatedStudent.role,
      })

      if (!response.ok) {
        throw new Error("Failed to update student")
      }

      // Refresh the list
      await fetchStudents()
    } catch (err) {
      console.error("Error updating student:", err)
      alert("Failed to update student")
    }
  }

  const handleDeleteStudent = async (studentId: string) => {
    try {
      const response = await api.delete(`/auth/students/${studentId}`)

      if (!response.ok) {
        throw new Error("Failed to delete student")
      }

      // Refresh the list
      await fetchStudents()
    } catch (err) {
      console.error("Error deleting student:", err)
      alert("Failed to delete student")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "inactive":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
      case "suspended":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <>
      <Card className="border-gray-200 shadow-sm bg-white">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Enrolled Students</CardTitle>
              <p className="text-sm text-gray-500 mt-1">{filteredStudents.length} students found</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by name or email..."
                  className="pl-10 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="hover:bg-gray-100 bg-transparent">
                <Filter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="hover:bg-gray-100 bg-transparent">
                <Download className="w-4 h-4" />
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Student
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading students...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500">{error}</p>
              <Button onClick={fetchStudents} className="mt-4">Retry</Button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Name</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Email</th>
                      <th className="text-center py-4 px-4 font-semibold text-gray-700">Provider</th>
                      <th className="text-center py-4 px-4 font-semibold text-gray-700">Join Date</th>
                      <th className="text-center py-4 px-4 font-semibold text-gray-700">Status</th>
                      <th className="text-center py-4 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student, idx) => {
                      const studentId = student._id || student.id || ""
                      const joinDate = student.createdAt
                        ? new Date(student.createdAt).toLocaleDateString()
                        : "N/A"
                      const status = student.status || "active"

                      return (
                        <motion.tr
                          key={studentId}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors group"
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
                                {student.name.charAt(0)}
                              </div>
                              <p className="font-semibold text-gray-900">{student.name}</p>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-gray-600">{student.email}</td>
                          <td className="py-4 px-4 text-center">
                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold capitalize">
                              {student.provider || "local"}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center text-gray-600">{joinDate}</td>
                          <td className="py-4 px-4 text-center">
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(status)}`}
                            >
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <div className="flex gap-2 justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-blue-100 hover:text-blue-600"
                                onClick={() => setEditingStudent(student)}
                              >
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-red-600 hover:bg-red-100"
                                onClick={() => setDeletingStudent(student)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {filteredStudents.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No students found</p>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {editingStudent && (
        <StudentEditDialog
          student={editingStudent}
          onSave={(updatedStudent: Student) => {
            handleUpdateStudent(updatedStudent)
            setEditingStudent(null)
          }}
          onClose={() => setEditingStudent(null)}
        />
      )}

      {deletingStudent && (
        <StudentDeleteDialog
          student={deletingStudent}
          onConfirm={() => {
            const studentId = deletingStudent._id || deletingStudent.id || ""
            if (studentId) {
              handleDeleteStudent(studentId)
            }
            setDeletingStudent(null)
          }}
          onCancel={() => setDeletingStudent(null)}
        />
      )}
    </>
  )
}
