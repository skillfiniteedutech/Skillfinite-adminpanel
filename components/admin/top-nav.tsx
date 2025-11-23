"use client"

import { memo } from "react"
import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface TopNavProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

const SearchBar = memo(() => (
  <div className="hidden md:flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-2 flex-1 max-w-xl group hover:border-gray-300 transition-colors shadow-sm">
    <Search className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0" />
    <input
      type="text"
      placeholder="Search students, courses, mentors..."
      className="bg-transparent text-gray-700 placeholder:text-gray-400 focus:outline-none w-full text-sm"
    />
    <kbd className="hidden lg:inline-flex h-5 select-none items-center gap-1 rounded border border-gray-200 bg-gray-50 px-1.5 font-mono text-[10px] font-medium text-gray-500">
      <span className="text-xs">⌘</span>K
    </kbd>
  </div>
))

SearchBar.displayName = "SearchBar"

const NotificationButton = memo(() => (
  <Button variant="ghost" size="icon" className="relative hover:bg-gray-100 rounded-lg">
    <Bell className="w-5 h-5 text-gray-600" />
    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 hover:bg-red-500 text-[10px]">
      3
    </Badge>
  </Button>
))

NotificationButton.displayName = "NotificationButton"

const UserMenu = memo(() => {
  const { user, logout } = useAuth()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-2 h-auto py-1.5">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-gray-900">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
          <Avatar className="h-9 w-9 ring-2 ring-gray-100">
            <AvatarFallback className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-semibold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-semibold">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
            <Badge className="w-fit capitalize mt-1">{user?.role}</Badge>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>My Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600">
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

UserMenu.displayName = "UserMenu"

export const TopNav = memo(({ sidebarOpen, setSidebarOpen }: TopNavProps) => {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-30 flex-shrink-0">
      <div className="flex items-center justify-between h-16 px-6 gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <SearchBar />
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <NotificationButton />
          <UserMenu />
        </div>
      </div>
    </header>
  )
})

TopNav.displayName = "TopNav"
