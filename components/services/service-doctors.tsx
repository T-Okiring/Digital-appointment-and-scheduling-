"use client"

import { getServiceDoctors } from "@/actions/booking"
import { useEffect, useState } from "react"
import { Skeleton } from "../ui/skeleton"

interface Doctor {
  id: string
  user: {
    id: string
    name: string
    firstName: string
    lastName: string
    image: string | null
    email: string
  }
  specialization: string
  experience: number
  bio: string | null
  consultationFee: string
}

export default function ServiceDoctors({ serviceId }: { serviceId: string }) {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const result = await getServiceDoctors(serviceId)
        if (result.error === null && result.status === 200) {
          const mapped: Doctor[] = (result.data || []).map((d: any) => ({
            id: d.id,
            user: {
              id: d.id,
              name: d.name,
              firstName: d.firstName,
              lastName: d.lastName,
              image: d.image ?? null,
              email: d.email,
            },
            specialization: d.specialization,
            experience: d.experience,
            bio: d.bio ?? null,
            consultationFee: d.consultationFee?.toString ? d.consultationFee.toString() : String(d.consultationFee),
          }))
          setDoctors(mapped)
        }
      } catch (error) {
        console.error("Error fetching doctors:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDoctors()
  }, [serviceId])

  return (
    <section className="relative py-16 md:py-24 bg-slate-50 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-blue-600 font-semibold text-sm mb-4">OUR TEAM</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-balance">Meet Our Expert Doctors</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg">
                <Skeleton className="w-full h-64" />
                <div className="p-6 space-y-4">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            ))
          ) : doctors.length > 0 ? (
            doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <img
                  src={doctor.user.image || `/placeholder.svg?height=256&width=400&query=doctor ${doctor.user.name}`}
                  alt={doctor.user.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-bold text-lg text-slate-900 mb-1">
                    Dr. {doctor.user.firstName} {doctor.user.lastName}
                  </h3>
                  <p className="text-blue-600 font-semibold text-sm mb-4">{doctor.specialization}</p>
                  <p className="text-slate-600 text-sm mb-6">{doctor.experience}+ years of experience</p>
                  {doctor.bio && <p className="text-slate-600 text-sm mb-6">{doctor.bio}</p>}

                  <div className="space-y-3">
                    <p className="text-blue-600 font-semibold text-sm">Fee: ${doctor.consultationFee}</p>
                    <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
                      Book Appointment
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-slate-600">No doctors available for this service</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
