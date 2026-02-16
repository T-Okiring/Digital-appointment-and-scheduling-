"use client"

import { Phone, Mail, Star, Award } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface DoctorDetailHeaderProps {
  doctor: {
    id: string
    firstName: string
    lastName: string
    image?: string
    phone?: string
    email: string
    status: boolean
    doctorProfile?: {
      specialization: string
      qualification: string
      experience: number
      bio?: string
      consultationFee: string
    }
  }
}

export default function DoctorDetailHeader({ doctor }: DoctorDetailHeaderProps) {
  const fullName = `${doctor.firstName} ${doctor.lastName}`
  const initials = `${doctor.firstName[0]}${doctor.lastName[0]}`.toUpperCase()

  return (
    <section className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-end">
          {/* Doctor Avatar */}
          <div className="relative">
            <Avatar className="h-40 w-40 border-4 border-white shadow-xl">
              <AvatarImage src={doctor.image || "/placeholder.svg"} alt={fullName} />
              <AvatarFallback className="text-3xl bg-blue-500">{initials}</AvatarFallback>
            </Avatar>
            {doctor.status && (
              <div className="absolute bottom-2 right-2 h-6 w-6 bg-green-500 rounded-full border-2 border-white" />
            )}
          </div>

          {/* Doctor Info */}
          <div className="flex-1">
            <div className="flex flex-col gap-2 mb-4">
              <h1 className="text-4xl font-bold">{fullName}</h1>
              <p className="text-blue-100 text-lg">{doctor.doctorProfile?.specialization}</p>
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              <Badge className="bg-blue-500 hover:bg-blue-600">
                <Award className="w-3 h-3 mr-1" />
                {doctor.doctorProfile?.qualification}
              </Badge>
              <Badge className="bg-green-500 hover:bg-green-600">
                <Star className="w-3 h-3 mr-1" />
                {doctor.doctorProfile?.experience} yrs Experience
              </Badge>
              <Badge className="bg-amber-500 hover:bg-amber-600">${doctor.doctorProfile?.consultationFee}</Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {doctor.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{doctor.phone}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{doctor.email}</span>
              </div>
            </div>
          </div>
        </div>

        {doctor.doctorProfile?.bio && (
          <div className="mt-8 pt-8 border-t border-blue-400">
            <p className="text-blue-50 leading-relaxed">{doctor.doctorProfile.bio}</p>
          </div>
        )}
      </div>
    </section>
  )
}
