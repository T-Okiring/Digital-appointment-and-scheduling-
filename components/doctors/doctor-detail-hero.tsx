"use client"

import type { User } from "next-auth"
import { Star, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DoctorProfile {
  id: string
  specialization: string
  qualification: string
  experience: number
  licenseNumber: string
  bio: string | null
  consultationFee: number
  availableFrom: string
  availableTo: string
  workingDays: string[]
}

interface DoctorDetailHeroProps {
  doctor: User & { doctorProfile: DoctorProfile }
  appointmentCount: number
  onBookClick: () => void
}

export default function DoctorDetailHero({ doctor, appointmentCount, onBookClick }: DoctorDetailHeroProps) {
  const rating = 4.8
  const reviews = 240

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background pt-20 pb-12">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full -ml-40 -mb-40"></div>

      <div className="relative max-w-7xl mx-auto px-6 z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Doctor Image */}
          <div className="md:col-span-1">
            <div className="relative">
              <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 p-1 overflow-hidden">
                <img
                  src={doctor.image || "/placeholder.svg?height=400&width=400&query=doctor+professional"}
                  alt={doctor.name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              {/* Rating badge */}
              <div className="absolute -bottom-3 -right-3 bg-white shadow-lg rounded-full p-3 flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <div className="text-center">
                  <div className="text-sm font-bold text-foreground">{rating}</div>
                  <div className="text-xs text-muted-foreground">({reviews})</div>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor Info */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">{doctor.name}</h1>
              <p className="text-lg text-primary font-semibold mb-3">{doctor.doctorProfile.specialization}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {doctor.doctorProfile.workingDays.slice(0, 3).map((day) => (
                  <span key={day} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {day}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-card border border-border">
                <div className="text-2xl font-bold text-primary">{doctor.doctorProfile.experience}+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <div className="text-2xl font-bold text-primary">{appointmentCount}+</div>
                <div className="text-sm text-muted-foreground">Happy Patients</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <div className="text-2xl font-bold text-primary">${doctor.doctorProfile.consultationFee}</div>
                <div className="text-sm text-muted-foreground">Consultation Fee</div>
              </div>
            </div>

            {/* Contact & CTA */}
            <div className="flex items-center gap-4 pt-4">
              <Button
                onClick={onBookClick}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-xl font-semibold"
                size="lg"
              >
                Book Appointment Now
              </Button>
              <Button variant="outline" className="px-6 py-6 rounded-xl border-2 bg-transparent" size="lg">
                <Phone className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
