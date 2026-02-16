"use client"

import { useState, useEffect, useRef } from "react"
import { Search, Menu, ShieldCheck, X, User } from "lucide-react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  
  const { data: session, status } = useSession()
  const router = useRouter()
  const isLoading = status === "loading"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close drawer when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        setDrawerOpen(false)
      }
    }

    if (drawerOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }

    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [drawerOpen])

  const handleAuthAction = () => {
    if (session) {
      router.push("/dashboard")
    } else {
      router.push("/login")
    }
  }

  const handleSignOut = async () => {
    await signOut({ redirect: false })
    router.push("/")
    setDrawerOpen(false)
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 py-4 ${
        isScrolled
          ? "bg-white/10 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg border border-white/20 group-hover:bg-white/30 transition-colors">
            <ShieldCheck className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            Zia Angelina Hospital
          </span>
        </a>

        {/* Center Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/90">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <a href="#" className="hover:text-white transition-colors">Services</a>
          <a href="#" className="hover:text-white transition-colors">Gallery</a>
          <a href="#" className="hover:text-white transition-colors">Doctors</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </nav>

        {/* Right: Search, Login/Dashboard, Hamburger */}
        <div className="flex items-center gap-6 text-white">
          <button className="hover:opacity-80 transition-opacity">
            <Search className="w-4 h-4" strokeWidth={2} />
          </button>

          {/* Auth Button - Desktop */}
          {!isLoading && (
            <div className="hidden lg:flex items-center gap-3">
              {session ? (
                <>
                  <button
                    onClick={handleAuthAction}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 text-sm font-medium rounded-lg transition-colors border border-white/20"
                  >
                    <User className="w-4 h-4" />
                    <span>Dashboard</span>
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="bg-red-600/80 hover:bg-red-600 px-4 py-2 text-sm font-medium rounded-lg transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAuthAction}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm font-medium rounded-lg transition-colors"
                >
                  Login
                </button>
              )}
            </div>
          )}

          <button
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden hover:opacity-80 transition-opacity"
          >
            <Menu className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity" />
      )}

      <div
        ref={drawerRef}
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b">
          <span className="text-lg font-semibold">Menu</span>
          <button onClick={() => setDrawerOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col p-5 text-sm font-medium space-y-4">
          <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Services</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Gallery</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Doctors</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>

          {/* Mobile Auth Buttons */}
          {!isLoading && (
            <div className="mt-4 space-y-3 pt-4 border-t">
              {session ? (
                <>
                  <div className="px-3 py-2 bg-gray-100 rounded-lg">
                    <p className="text-xs text-gray-600">Signed in as</p>
                    <p className="font-medium text-gray-900 truncate">
                      {session.user?.email || session.user?.name}
                    </p>
                  </div>
                  <button
                    onClick={handleAuthAction}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <User className="w-4 h-4" />
                    <span>Dashboard</span>
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAuthAction}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-center transition-colors"
                >
                  Login
                </button>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}