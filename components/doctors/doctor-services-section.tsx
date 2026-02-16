"use client"

import { Stethoscope, Heart, Pill } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function DoctorServicesSection() {
  const services = [
    {
      id: "1",
      title: "General Consultation",
      description: "Comprehensive health checkup and consultation",
      icon: Stethoscope,
    },
    {
      id: "2",
      title: "Health Assessment",
      description: "Detailed health evaluation and diagnosis",
      icon: Heart,
    },
    {
      id: "3",
      title: "Prescription & Treatment",
      description: "Treatment plan and prescription issuance",
      icon: Pill,
    },
  ]

  return (
    <section className="py-16 px-6 bg-card border-t border-b border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">Services Offered</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card key={service.id} className="p-6 hover:shadow-lg transition-shadow border-2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{service.title}</h3>
                </div>
                <p className="text-muted-foreground">{service.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
