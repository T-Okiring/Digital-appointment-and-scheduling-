"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Calendar, BarChart3, Pill, Activity, Settings, LogOut, ChevronLeft, Search, ChartBarStacked, User, Book } from "lucide-react"
import { useState, useMemo } from "react"

// Define user roles
enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
  DOCTOR = "DOCTOR"
}

// Define navigation items with role restrictions
const navItems = [
  { 
    label: "Home", 
    icon: Home, 
    href: "/dashboard",
    roles: [UserRole.USER, UserRole.ADMIN, UserRole.DOCTOR] // All roles can access
  },
  { 
    label: "Categories", 
    icon: ChartBarStacked, 
    href: "/dashboard/categories",
    roles: [UserRole.ADMIN] 
  },
  { 
    label: "Services", 
    icon: ChartBarStacked, 
    href: "/dashboard/services",
    roles: [UserRole.ADMIN] 
  },
  { 
    label: "Appointments", 
    icon: Calendar, 
    href: "/dashboard/appointments",
    roles: [UserRole.USER, UserRole.DOCTOR, UserRole.ADMIN] // Users, doctors, and admins
  },
  { 
    label: "Bookings", 
    icon: Book, 
    href: "/dashboard/bookings",
    roles: [UserRole.USER, UserRole.DOCTOR, UserRole.ADMIN] // Users, doctors, and admins
  },
  { 
    label: "Doctors", 
    icon: User, 
    href: "/dashboard/doctors",
    roles: [UserRole.ADMIN] // Users, doctors, and admins
  },
 
 
]

interface SidebarProps {
  userRole?: UserRole // Pass the current user's role as a prop
}

export default function Sidebar({ userRole = UserRole.USER }: SidebarProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)

  // Filter navigation items based on user role
  const filteredNavItems = useMemo(() => {
    return navItems.filter(item => item.roles.includes(userRole))
  }, [userRole])

  return (
    <aside
      className={`hidden md:flex flex-col bg-white border-r border-slate-200 h-screen sticky top-0 transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Logo */}
      <div className="p-6 flex items-center justify-between border-b border-slate-200">
        <div className={`flex items-center gap-2 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">Z</div>
          {isOpen && <span className="text-xl font-bold text-slate-900">ia Angelina</span>}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="text-slate-600 hover:bg-blue-50"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform ${!isOpen && "rotate-180"}`} />
        </Button>
      </div>

      {/* Search */}
      {isOpen && (
        <div className="px-4 py-4 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 w-full text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Role Badge (for demo purposes) */}
      {isOpen && (
        <div className="px-4 py-2 border-b border-slate-100">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            Role: {userRole}
          </span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
        {filteredNavItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start gap-3 transition-all ${
                  isActive
                    ? "bg-blue-100 text-blue-600 hover:bg-blue-100"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                } ${!isOpen && "justify-center"}`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span>{item.label}</span>}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 space-y-2 border-t border-slate-200">
        <Button
          variant="ghost"
          className={`w-full justify-start gap-3 text-slate-600 hover:bg-slate-100 ${!isOpen && "justify-center"}`}
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span>Settings</span>}
        </Button>
        <Button
          variant="ghost"
          className={`w-full justify-start gap-3 text-slate-600 hover:bg-red-50 hover:text-red-600 ${
            !isOpen && "justify-center"
          }`}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span>Logout</span>}
        </Button>
      </div>
    </aside>
  )
}