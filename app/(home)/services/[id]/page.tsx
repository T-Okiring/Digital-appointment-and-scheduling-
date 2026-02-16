"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import ServiceHero from "@/components/services/service-hero"
import ServiceOverview from "@/components/services/service-overview"
import ServiceFacilities from "@/components/services/service-facilities"
import ServiceDoctors from "@/components/services/service-doctors"
import ServiceTestimonials from "@/components/services/service-testimonials"
import ServiceBooking from "@/components/services/service-booking"
import { Skeleton } from "@/components/ui/skeleton"
import { useSession } from "next-auth/react"
import { getServiceById } from "@/actions/services" // Import your action
import Doctors from "@/components/home/doctors"

interface Service {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  duration: number
  imageUrl: string | null
  isActive: boolean
  categoryId: string | null
}

export default function ServiceDetailPage() {
  const { data: session } = useSession()
  const params = useParams()
  const router = useRouter()
  const serviceId = params.id as string
  const [isLoading, setIsLoading] = useState(true)
  const [service, setService] = useState<Service | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchService = async () => {
      try {
        const result = await getServiceById(serviceId)
        
        if (result.error || !result.data) {
          setError(result.error || "Service not found")
          setService(null)
          return
        }
        
        setService(result.data)
      } catch (err) {
        console.error("Error fetching service:", err)
        setError("Failed to load service")
      } finally {
        setIsLoading(false)
      }
    }

    fetchService()
  }, [serviceId])

  if (isLoading) {
    return (
      <main className="bg-slate-50">
        <div className="h-96 bg-slate-200 animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-6 py-16 space-y-8">
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </main>
    )
  }

  if (error || !service) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Service Not Found</h1>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="bg-slate-50">
      <ServiceHero service={service} />
      <ServiceOverview service={service} />
      <ServiceFacilities service={service} />
      <Doctors />
      <ServiceTestimonials service={service} />
      <ServiceBooking 
        service={service} 
        isAuthenticated={!!session}
      />
    </main>
  )
}