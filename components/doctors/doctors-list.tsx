"use client"

import { Plus } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

interface Doctor {
  id: string
  name: string
  specialty: string
  image: string
  rating?: number
  appointments?: number
}

export default function DoctorsList({ doctors }: { doctors: Doctor[] }) {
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

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  )
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/doctor/${doctor.id}`} className="group cursor-pointer block">
      <div
        className="relative rounded-2xl h-96 overflow-hidden mb-5"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Doctor Image */}
        <img
          src={doctor.image || "/placeholder.svg"}
          alt={doctor.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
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
            <div className="bg-blue-600 p-1.5 rounded-full hover:bg-blue-700 transition-colors cursor-pointer">
              <Plus className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
          </div>
        </div>
      </div>

      {/* Doctor Info */}
      <h3 className="text-lg font-semibold text-slate-900 tracking-tight">{doctor.name}</h3>
      <p className="text-blue-600 font-medium text-sm mt-1">{doctor.specialty}</p>
    </Link>
  )
}
