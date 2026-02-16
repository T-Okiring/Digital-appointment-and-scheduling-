"use client"

import { Plus } from "lucide-react"
import { useState, useEffect } from "react"
import { getAllDoctors } from "@/actions/doctors" // Adjust path as needed
import Link from "next/link"
import { Skeleton } from "@/components/ui/skeleton"

// Fallback doctor images
const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?q=80&w=1000&auto=format&fit=crop",
]

// Type definitions based on your schema
interface DoctorData {
  id: string
  name: string
  specialty: string
  image: string
  rating: number
  appointments: number
}

// Helper function to get a consistent random image for each doctor
function getDoctorImage(doctorId: string, existingImage?: string): string {
  if (existingImage && existingImage !== "/doctor-profile.png") {
    return existingImage
  }
  
  // Use doctor ID to generate consistent random index
  const hash = doctorId.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc)
  }, 0)
  
  const index = Math.abs(hash) % FALLBACK_IMAGES.length
  return FALLBACK_IMAGES[index]
}

export default function Doctors() {
  const [doctors, setDoctors] = useState<DoctorData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchDoctors() {
      try {
        setIsLoading(true)
        const { data, error } = await getAllDoctors() // Fetch all doctors
        
        if (error) {
          setError(error)
        } else if (data) {
          // Map doctors with fallback images
          const doctorsWithImages = data.map(doctor => ({
            ...doctor,
            image: getDoctorImage(doctor.id, doctor.image)
          }))
          setDoctors(doctorsWithImages)
        }
      } catch (err) {
        setError("Failed to load doctors")
        console.error("Error fetching doctors:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDoctors()
  }, [])

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Our Specialists</h2>
            <p className="text-slate-600">Meet our team of experienced healthcare professionals.</p>
          </div>
          <Link 
            href="/doctors" 
            className="hidden md:flex items-center gap-2 text-slate-900 font-medium border text-sm border-slate-200 px-6 py-2.5 rounded-full hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            View All Doctors →
          </Link>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <DoctorCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="text-center py-12">
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="text-blue-600 hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Doctors Grid */}
        {!isLoading && !error && doctors.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && doctors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600">No doctors available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  )
}

function DoctorCard({ doctor }: { doctor: DoctorData }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="group cursor-pointer">
      <Link href={`/doctor/${doctor.id}`}>
        <div
          className="relative rounded-2xl h-96 overflow-hidden mb-5"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Doctor Image */}
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              // Fallback if image fails to load
              const target = e.target as HTMLImageElement
              target.src = FALLBACK_IMAGES[0]
            }}
          />

          {/* Gradient Overlay + Content */}
          <div
            className={`absolute inset-x-0 bottom-0 p-4 transition-all duration-300 transform ${
              isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-b-2xl pointer-events-none"></div>

            {/* Content */}
            <div className="relative flex justify-between items-center text-white">
              <span className="text-sm font-semibold">Book Appointment</span>
              <div className="bg-blue-600 p-1.5 rounded-full hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4 text-white" strokeWidth={2} />
              </div>
            </div>
          </div>
        </div>

        {/* Doctor Info */}
        <h3 className="text-lg font-semibold text-slate-900 tracking-tight">{doctor.name}</h3>
        <p className="text-blue-600 font-medium text-sm mt-1">{doctor.specialty}</p>
      </Link>
    </div>
  )
}

function DoctorCardSkeleton() {
  return (
    <div className="group">
      <Skeleton className="relative rounded-2xl h-96 overflow-hidden mb-5" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-2/3 mt-2" />
      </div>
    </div>
  )
}