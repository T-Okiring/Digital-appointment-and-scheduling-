"use client"

import { Award, FileText, BookOpen } from "lucide-react"

interface DoctorProfile {
  qualification: string
  experience: number
  licenseNumber: string
  bio: string | null
}

interface DoctorAboutSectionProps {
  doctorProfile: DoctorProfile
  name: string
}

export default function DoctorAboutSection({ doctorProfile, name }: DoctorAboutSectionProps) {
  return (
    <section className="py-16 px-6 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-8 text-balance">About Dr. {name.split(" ")[0]}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Qualification */}
          <div className="space-y-4 p-6 rounded-xl bg-background border border-border">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Qualification</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">{doctorProfile.qualification}</p>
          </div>

          {/* License */}
          <div className="space-y-4 p-6 rounded-xl bg-background border border-border">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">License</h3>
            </div>
            <p className="text-muted-foreground font-mono text-sm">{doctorProfile.licenseNumber}</p>
            <p className="text-xs text-muted-foreground">Verified & Licensed</p>
          </div>

          {/* Experience */}
          <div className="space-y-4 p-6 rounded-xl bg-background border border-border">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Experience</h3>
            </div>
            <p className="text-muted-foreground">
              {doctorProfile.experience} years of professional experience in healthcare
            </p>
          </div>
        </div>

        {/* Bio */}
        {doctorProfile.bio && (
          <div className="p-8 rounded-xl bg-background border border-border">
            <h3 className="font-semibold text-foreground mb-4">Biography</h3>
            <p className="text-muted-foreground leading-relaxed text-balance">{doctorProfile.bio}</p>
          </div>
        )}
      </div>
    </section>
  )
}
