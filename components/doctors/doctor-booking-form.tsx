"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Calendar, Clock, AlertCircle, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { createAppointment, getDoctorAvailableSlots } from "@/actions/doctors"
import toast from "react-hot-toast"

interface DoctorBookingFormProps {
  doctorId: string
  doctorName: string
  consultationFee: string
  isAuthenticated: boolean
}

export default function DoctorBookingForm({
  doctorId,
  doctorName,
  consultationFee,
  isAuthenticated,
}: DoctorBookingFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [availableSlots, setAvailableSlots] = useState<string[]>([])

  const [formData, setFormData] = useState({
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
    symptoms: "",
    notes: "",
  })

  useEffect(() => {
    if (formData.appointmentDate && isAuthenticated) {
      const fetchSlots = async () => {
        setSlotsLoading(true)
        try {
          const result = await getDoctorAvailableSlots(doctorId, formData.appointmentDate)
          if (result.error) {
            toast.error( result.error)
            setAvailableSlots([])
          } else {
            setAvailableSlots(result.data || [])
          }
        } catch (error) {
          console.error("Error fetching slots:", error)
          toast.error("Failed to fetch available slots")
          setAvailableSlots([])
        } finally {
          setSlotsLoading(false)
        }
      }
      fetchSlots()
    }
  }, [formData.appointmentDate, doctorId, isAuthenticated])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleTimeChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      appointmentTime: value,
    }))
  }

  const handleSubmit = async () => {
    if (!formData.appointmentDate || !formData.appointmentTime) {
      toast.error("Please select both date and time")
      return
    }

    if (!formData.reason.trim()) {
      toast.error("Please provide a reason for your visit")
      return
    }

    setIsLoading(true)

    try {
      const result = await createAppointment({
        doctorId,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        reason: formData.reason,
        symptoms: formData.symptoms,
        notes: formData.notes,
      })
    //    console.log(result," Appointment Result")
      if (result.error) {
        toast.error(result.error)
        return
      }

      toast.success(`Appointment booked with Dr. ${doctorName} on ${new Date(formData.appointmentDate).toLocaleDateString()} at ${formData.appointmentTime}`)

      setFormData({
        appointmentDate: "",
        appointmentTime: "",
        reason: "",
        symptoms: "",
        notes: "",
      })
      setAvailableSlots([])
    } catch (error) {
      console.error("Error booking appointment:", error)
      toast.error("Failed to book appointment")
    } finally {
      setIsLoading(false)
    }
  }

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split("T")[0]

  return (
    <section className="bg-gradient-to-br from-blue-bg-blue-500/5 via-background to-accent/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2 text-balance">Book an Appointment</h2>
          <p className="text-muted-foreground text-lg">Schedule your visit with Dr. {doctorName}</p>
        </div>

        {!isAuthenticated && (
          <Alert className="mb-8 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
            <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <AlertDescription className="ml-2">
              <div>
                <p className="font-semibold text-yellow-900 dark:text-yellow-50 mb-2">Login Required</p>
                <p className="text-sm text-yellow-800 dark:text-yellow-100 mb-4">
                  Please login to your account to book an appointment. This helps us maintain your medical records and
                  appointment history.
                </p>
                <Button className="bg-yellow-600 hover:bg-yellow-700 dark:bg-yellow-700 dark:hover:bg-yellow-800 text-white">
                  Sign In
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        <Card className="shadow-2xl border-border">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-2 p-8">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="appointmentDate" className="text-foreground font-semibold mb-2 block">
                    Preferred Date *
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-muted-foreground pointer-events-none" />
                    <Input
                      id="appointmentDate"
                      name="appointmentDate"
                      type="date"
                      value={formData.appointmentDate}
                      onChange={handleChange}
                      min={minDate}
                      className="pl-10"
                      required
                      disabled={!isAuthenticated}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="appointmentTime" className="text-foreground font-semibold mb-2 block">
                    Preferred Time *
                  </Label>
                  <div className="relative">
                    {slotsLoading ? (
                      <Skeleton className="h-10 w-full" />
                    ) : (
                      <>
                        <Clock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground z-10 pointer-events-none" />
                        <Select
                          value={formData.appointmentTime}
                          onValueChange={handleTimeChange}
                          disabled={!isAuthenticated || availableSlots.length === 0}
                        >
                          <SelectTrigger className="pl-10">
                            <SelectValue placeholder="Select a time slot" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableSlots.length > 0 ? (
                              availableSlots.map((slot) => (
                                <SelectItem key={slot} value={slot}>
                                  {slot}
                                </SelectItem>
                              ))
                            ) : (
                              <SelectItem value="no-slots" disabled>
                                No slots available
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                      </>
                    )}
                  </div>
                  {formData.appointmentDate && availableSlots.length === 0 && !slotsLoading && (
                    <p className="text-sm text-muted-foreground mt-2">No available slots for this date</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="reason" className="text-foreground font-semibold mb-2 block">
                    Reason for Visit *
                  </Label>
                  <Textarea
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="Describe the reason for your visit"
                    rows={3}
                    disabled={!isAuthenticated}
                    className="resize-none"
                  />
                </div>

                <div>
                  <Label htmlFor="symptoms" className="text-foreground font-semibold mb-2 block">
                    Symptoms (if any)
                  </Label>
                  <Textarea
                    id="symptoms"
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleChange}
                    placeholder="Describe any symptoms you're experiencing"
                    rows={3}
                    disabled={!isAuthenticated}
                    className="resize-none"
                  />
                </div>

                <div>
                  <Label htmlFor="notes" className="text-foreground font-semibold mb-2 block">
                    Additional Notes
                  </Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Any additional information"
                    rows={2}
                    disabled={!isAuthenticated}
                    className="resize-none"
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={isLoading || !isAuthenticated || availableSlots.length === 0 || !formData.reason.trim()}
                  className="w-full bg-blue-700 hover:bg-blue-500/90 text-bluebg-blue-500-foreground font-semibold py-6 text-lg"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Booking...
                    </>
                  ) : (
                    "Book Appointment"
                  )}
                </Button>
              </div>
            </div>

            {/* Info Panel */}
            <div className="bg-gradient-to-br from-blue-bg-blue-500 to-blue-bg-blue-500/80 text-blue-bg-blue-500-foreground p-8 flex flex-col justify-between rounded-r-lg">
              <div className="space-y-6">
                <div>
                  <p className="text-blue-bg-blue-500-foreground/70 text-sm font-semibold mb-2">DOCTOR</p>
                  <p className="text-2xl font-bold">{doctorName}</p>
                </div>

                <Card className="bg-white/15 backdrop-blur border-white/20">
                  <CardContent className="p-4">
                    <p className="text-blue-bg-blue-500-foreground/80 text-sm mb-1">Consultation Fee</p>
                    <p className="text-3xl font-bold text-white">{consultationFee}</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/15 backdrop-blur border-white/20">
                  <CardContent className="p-4">
                    <p className="text-blue-bg-blue-500-foreground/80 text-sm mb-2">Duration</p>
                    <p className="font-semibold text-white">30 minutes</p>
                  </CardContent>
                </Card>

                <div className="pt-4 border-t border-white/20">
                  <p className="text-blue-bg-blue-500-foreground/70 text-sm mb-3">Questions?</p>
                  <p className="text-white font-semibold">Contact Support</p>
                  <p className="text-blue-bg-blue-500-foreground/80 text-sm">Available 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
