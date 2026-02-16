"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent, 
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Bell, Settings, LogOut, Search, Home } from "lucide-react"
import { signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Navbar({ session }: { session: any }) {
  const router = useRouter()
  const [showSignOutDialog, setShowSignOutDialog] = useState(false)

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" })
  }

  const handleHomeRedirect = () => {
    router.push("/")
  }

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 px-4 md:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left Section - Search */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-9 pr-4 h-9 w-full border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>
          </div>

          {/* Right Section - Icons and User */}
          <div className="flex items-center gap-3 md:gap-4">
            <Button variant="ghost" size="sm" className="md:hidden">
              <Search className="w-4 h-4 text-slate-600" />
            </Button>

            <Button variant="ghost" size="sm" className="text-slate-600 hover:text-blue-600 hover:bg-blue-50">
              <Bell className="w-5 h-5" />
              <span className="absolute w-2 h-2 bg-red-500 rounded-full top-2 right-2"></span>
            </Button>

            <Button variant="ghost" size="sm" className="text-slate-600 hover:text-blue-600 hover:bg-blue-50">
              <Settings className="w-5 h-5" />
            </Button>

            <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-200">
              <div className="flex flex-col items-end">
                <p className="text-sm font-medium text-slate-900">{session?.user?.name || "User"}</p>
                <p className="text-xs text-slate-500">Healthcare Provider</p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
                alt={session?.user?.name || "User"}
                className="w-9 h-9 rounded-full object-cover"
              />
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSignOutDialog(true)}
              className="text-slate-600 hover:text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      <AlertDialog open={showSignOutDialog} onOpenChange={setShowSignOutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Sign Out</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to sign out? You'll need to log in again to access your account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel className="mt-0">Cancel</AlertDialogCancel>
            <Button
              variant="outline"
              onClick={handleHomeRedirect}
              className="w-full sm:w-auto"
            >
              <Home className="w-4 h-4 mr-2" />
              Go to Home
            </Button>
            <AlertDialogAction
              onClick={handleSignOut}
              className="bg-red-600 hover:bg-red-700 w-full sm:w-auto"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}