"use client"

import { ArrowLeft, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import type { ReactNode } from "react"

interface AuthLayoutProps {
  children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const router = useRouter()

  return (
    <div className="min-h-screen">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="
          absolute top-6 left-6 z-10 flex items-center gap-2
          px-4 py-2 rounded-xl

          bg-white/20 backdrop-blur-md border border-white/30
          hover:bg-white/30 hover:border-white/40
          shadow-md hover:shadow-lg
          transition-all duration-200 group
        "
      >
        <ArrowLeft
          size={18}
          className="text-blue-700 group-hover:text-[#2956e6] transition-colors"
        />
        <span className="text-sm font-medium text-blue-700 group-hover:text-[#2956e6] transition-colors">
          Back
        </span>
      </button>

      {/* Home Button */}
      <button
        onClick={() => router.push("/")}
        className="
          absolute top-6 right-14 z-10 flex items-center gap-2
          px-4 py-2 rounded-xl

          bg-white/20 backdrop-blur-md border border-white/30
          hover:bg-white/30 hover:border-white/40
          shadow-md hover:shadow-lg
          transition-all duration-200 group
        "
      >
        <Home
          size={18}
          className="text-blue-700 group-hover:text-[#2956e6] transition-colors"
        />
        <span className="text-sm font-medium text-blue-700 group-hover:text-[#2956e6] transition-colors">
          Home
        </span>
      </button>

      <div className="overflow-hidden flex flex-col md:flex-row">
        {/* Left Panel */}
        <div className="md:w-[45%] w-full flex flex-col">
          <div className="h-64 md:h-80 lg:h-96 w-full overflow-hidden">
            <img
              src="https://img.freepik.com/premium-photo/young-adult-doctor-working-hospital_85869-1484.jpg"
              alt="Healthcare professional"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 bg-[#2456e6] flex flex-col">
            <div className="px-8 lg:px-10 pt-8 pb-10 flex flex-col gap-6">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full border-[1.5px] border-white flex items-center justify-center">
                  <div className="w-4 h-4 border-[3px] border-white border-t-transparent rounded-full"></div>
                </div>
                <span className="text-white text-lg tracking-tight font-semibold leading-snug">
                   Zia Angelina Hospital
                </span>
              </div>

              {/* Welcome Block */}
              <div className="bg-[#2654d1] bg-opacity-95 rounded-lg px-6 py-6">
                <div className="flex gap-3">
                  <div className="w-[1px] bg-white/70 rounded-full"></div>
                  <div className="space-y-2">
                    <p className="text-white/80 text-sm tracking-tight font-medium leading-snug">
                      Welcome to
                    </p>
                    <p className="text-white text-xl tracking-tight font-semibold leading-snug">
                       Zia Angelina Hospital
                    </p>
                    <p className="text-white text-base tracking-tight font-semibold leading-snug">
                      Hospital Management System
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-white/80 text-sm leading-relaxed font-normal">
                  Cloud Based Streamline Hospital Management system with centralized user friendly platform
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="md:w-1/2 w-full flex items-center justify-center px-8 lg:px-12 py-10 lg:py-12">
          {children}
        </div>
      </div>
    </div>
  )
}
