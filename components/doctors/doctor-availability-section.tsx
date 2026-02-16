"use client"

import { Clock, Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"

interface AvailabilitySectionProps {
  availableFrom: string
  availableTo: string
  workingDays: string[]
}

export default function DoctorAvailabilitySection({
  availableFrom,
  availableTo,
  workingDays,
}: AvailabilitySectionProps) {
  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-8">Availability & Schedule</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Working Hours */}
          <Card className="p-8 border-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-primary/10">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Working Hours</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
                <span className="text-muted-foreground">Start Time</span>
                <span className="font-semibold text-foreground text-lg">{availableFrom}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
                <span className="text-muted-foreground">End Time</span>
                <span className="font-semibold text-foreground text-lg">{availableTo}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
                <span className="text-muted-foreground">Duration per appointment</span>
                <span className="font-semibold text-foreground text-lg">30 mins</span>
              </div>
            </div>
          </Card>

          {/* Working Days */}
          <Card className="p-8 border-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-primary/10">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Working Days</h3>
            </div>

            <div className="space-y-2">
              {workingDays.map((day) => (
                <div key={day} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="font-medium text-foreground">{day}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
