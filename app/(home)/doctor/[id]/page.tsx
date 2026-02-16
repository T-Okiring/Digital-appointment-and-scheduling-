"use client"

import { useRef } from "react"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { Skeleton } from "@/components/ui/skeleton"
import DoctorDetailHero from "@/components/doctors/doctor-detail-hero"
import DoctorAboutSection from "@/components/doctors/doctor-about-section"
import DoctorAvailabilitySection from "@/components/doctors/doctor-availability-section"
import DoctorServicesSection from "@/components/doctors/doctor-services-section"
import DoctorBookingForm from "@/components/doctors/doctor-booking-form"
import DoctorReviewsSection from "@/components/doctors/doctor-reviews-section"
import DoctorFAQSection from "@/components/doctors/doctor-faq-section"
import { getDoctorById, getDoctorReviews } from "@/actions/doctors"
import type { User } from "next-auth"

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

interface Doctor extends User {
  firstName: string
  lastName: string
  doctorProfile?: DoctorProfile
  appointmentCount?: number
}

interface Review {
  id: string
  patientName: string
  patientImage: string | null
  rating: number
  comment: string
  date: Date
}

export default function DoctorDetailPage() {
  const { data: session } = useSession()
  const params = useParams()
  const doctorId = params.id as string

  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingReviews, setIsLoadingReviews] = useState(true)
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDoctorData = async () => {
      try {
        const result = await getDoctorById(doctorId)

        if (result.error || !result.data) {
          setError(result.error || "Doctor not found")
          setDoctor(null)
          return
        }

        setDoctor(result.data as any)
      } catch (err) {
        console.error("Error fetching doctor:", err)
        setError("Failed to load doctor information")
      } finally {
        setIsLoading(false)
      }
    }

    const fetchReviews = async () => {
      try {
        const result = await getDoctorReviews(doctorId)
        if (!result.error) {
          setReviews(result.data)
        }
      } catch (err) {
        console.error("Error fetching reviews:", err)
      } finally {
        setIsLoadingReviews(false)
      }
    }

    if (doctorId) {
      fetchDoctorData()
      fetchReviews()
    }
  }, [doctorId])

  const [scrollToBooking, setScrollToBooking] = useState(false)
  const bookingRef = useRef<HTMLDivElement>(null)

  const handleBookClick = () => {
    setScrollToBooking(true)
    bookingRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  if (isLoading) {
    return (
      <main className="bg-background min-h-screen">
        {/* Hero Skeleton */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Skeleton className="h-80 w-full rounded-2xl" />
              <div className="md:col-span-2 space-y-4">
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Sections Skeleton */}
        <div className="space-y-16 py-16">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="max-w-7xl mx-auto px-6">
              <Skeleton className="h-10 w-48 mb-8" />
              <Skeleton className="h-40 w-full" />
            </div>
          ))}
        </div>
      </main>
    )
  }

  if (error || !doctor || !doctor.doctorProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-foreground">Doctor Not Found</h1>
          <p className="text-muted-foreground">{error || "The doctor you're looking for doesn't exist."}</p>
          <a
            href="/"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            Back to Home
          </a>
        </div>
      </div>
    )
  }

  const fullName = `${doctor.firstName} ${doctor.lastName}`
  const appointmentCount = doctor.appointmentCount || 0
  const rating = 4.8
  const totalReviews = reviews.length

  return (
    <main className="bg-background min-h-screen">
      {/* Section 1: Hero */}
      <DoctorDetailHero doctor={doctor as any} appointmentCount={appointmentCount} onBookClick={handleBookClick} />

      {/* Section 2: About */}
      <DoctorAboutSection doctorProfile={doctor.doctorProfile} name={fullName} />

      {/* Section 3: Availability */}
      <DoctorAvailabilitySection
        availableFrom={doctor.doctorProfile.availableFrom}
        availableTo={doctor.doctorProfile.availableTo}
        workingDays={doctor.doctorProfile.workingDays}
      />

      {/* Section 4: Services */}
      <DoctorServicesSection />

      {/* Section 5: Reviews */}
      <DoctorReviewsSection
        reviews={reviews}
        isLoading={isLoadingReviews}
        rating={rating}
        totalReviews={totalReviews}
      />

      {/* Section 6: FAQ */}
      <DoctorFAQSection />

      {/* Section 7: Booking Form */}
      <div ref={bookingRef}>
        <DoctorBookingForm
          doctorId={doctor.id}
          doctorName={fullName}
          consultationFee={`$${doctor.doctorProfile.consultationFee}`}
          isAuthenticated={!!session}
        />
      </div>

      {/* Section 8: Contact & Map (Placeholder for future enhancement) */}
      <section className="py-16 px-6 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Get In Touch</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground text-sm">Phone</p>
                  <p className="text-foreground font-semibold text-lg">{doctor.phone || "Not listed"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Email</p>
                  <p className="text-foreground font-semibold text-lg">{doctor.email}</p>
                </div>
                <div className="pt-4">
                  <p className="text-muted-foreground mb-2">Need assistance?</p>
                  <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                    Contact Support
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-background rounded-lg border border-border p-8 flex items-center justify-center">
              <div className="text-center">
                <p className="text-muted-foreground mb-2">Clinic Location Map</p>
                <p className="text-sm text-muted-foreground">Map integration coming soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
