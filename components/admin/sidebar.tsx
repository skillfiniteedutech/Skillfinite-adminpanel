"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  UserCheck,
  BookOpen,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  ChevronLeft,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { memo } from "react"

const menuItems = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Students",
    href: "/admin/students",
    icon: Users,
  },
  {
    label: "Mentors",
    href: "/admin/mentors",
    icon: UserCheck,
  },
  {
    label: "Courses",
    href: "/admin/courses",
    icon: BookOpen,
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
  },
  {
    label: "Notifications",
    href: "/admin/notifications",
    icon: Bell,
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
]

interface SidebarProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const Sidebar = memo(function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const pathname = usePathname()
  const { logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <aside
      className={cn(
        "border-r border-gray-200 bg-white text-gray-900 flex flex-col h-full shadow-sm transition-all duration-300 relative flex-shrink-0",
        sidebarOpen ? "w-[208px]" : "w-[80px]",
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute -right-5 top-3 z-50 h-9 w-9 rounded-3xl border border-gray-200 bg-white shadow-md hover:bg-gray-100 transition-all duration-200"
      >
        {sidebarOpen ? (
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        ) : (
          <ChevronRight className="w-5 h-5 text-gray-600" />
        )}
      </Button>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="h-16 px-4 pt-2 border-b border-gray-200 leading-3 overflow-hidden"
      >
        {sidebarOpen ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg flex-shrink-0">
              <span className="text-base font-bold text-white">E</span>
            </div>
            <div className="min-w-0">
              <h2 className="font-bold text-base bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent truncate">
                Skillfinite
              </h2>
              <p className="text-xs text-gray-500 truncate">Admin Panel</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
              <span className="text-base font-bold text-white">E</span>
            </div>
          </div>
        )}
      </motion.div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto overflow-x-hidden">
        {menuItems.map((item, index) => {
          const Icon = item.icon
          const isActive = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                  sidebarOpen ? "" : "justify-center px-2",
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30"
                    : "text-gray-700 hover:bg-gray-100 hover:translate-x-1",
                )}
              >
                <div className={cn("flex items-center gap-3 z-10", !sidebarOpen && "justify-center")}>
                  <Icon
                    className={cn(
                      "w-4 h-4 transition-transform duration-200 flex-shrink-0",
                      isActive ? "" : "group-hover:scale-110",
                    )}
                  />
                  {sidebarOpen && (
                    <span
                      className={cn(
                        "text-xs font-medium whitespace-nowrap transition-opacity duration-200",
                        sidebarOpen ? "opacity-100" : "opacity-0",
                      )}
                    >
                      {item.label}
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          )
        })}
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-4 border-t border-gray-200"
      >
        <button
          onClick={handleLogout}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all duration-200 group",
            !sidebarOpen && "justify-center px-2",
          )}
        >
          <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform flex-shrink-0" />
          {sidebarOpen && (
            <span
              className={cn(
                "text-xs font-medium whitespace-nowrap transition-opacity duration-200",
                sidebarOpen ? "opacity-100" : "opacity-0",
              )}
            >
              Logout
            </span>
          )}
        </button>
      </motion.div>
    </aside>
  )
})
