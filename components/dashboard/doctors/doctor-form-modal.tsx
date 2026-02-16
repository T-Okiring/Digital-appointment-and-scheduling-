"use client"

import type React from "react"

import { useState } from "react"
import toast from "react-hot-toast"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { createDoctor } from "@/actions/doctors"


interface DoctorFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function DoctorFormModal({ isOpen, onClose, onSuccess }: DoctorFormModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    specialization: "",
    qualification: "",
    experience: "",
    licenseNumber: "",
    bio: "",
    consultationFee: "",
    availableFrom: "09:00",
    availableTo: "17:00",
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleWorkingDayChange = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      workingDays: prev.workingDays.includes(day)
        ? prev.workingDays.filter((d) => d !== day)
        : [...prev.workingDays, day],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      toast.error("Please fill all required fields")
      return
    }

    setIsLoading(true)
    try {
      const response = await createDoctor({
        ...formData,
        experience: Number.parseInt(formData.experience),
        consultationFee: Number.parseFloat(formData.consultationFee),
      })

      if (response.error) {
        toast.error(response.error)
      } else {
        toast.success("Doctor created successfully!")
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          password: "",
          specialization: "",
          qualification: "",
          experience: "",
          licenseNumber: "",
          bio: "",
          consultationFee: "",
          availableFrom: "09:00",
          availableTo: "17:00",
          workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        })
        onSuccess()
        onClose()
      }
    } catch (error) {
      toast.error("Failed to create doctor")
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const workingDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-lg">Add New Doctor</DialogTitle>
          <DialogDescription className="text-sm">Create a new doctor account with login credentials</DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[calc(90vh-150px)] pr-4">
          <form onSubmit={handleSubmit} className="space-y-4 p-4">
            {/* Personal Information */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm text-gray-700">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">First Name *</Label>
                  <Input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Enter first name"
                    className="text-sm"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Last Name *</Label>
                  <Input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Enter last name"
                    className="text-sm"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm text-gray-700">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">Email *</Label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="doctor@hospital.com"
                    className="text-sm"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Phone</Label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    className="text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Login Credentials */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm text-gray-700">Login Credentials</h3>
              <div>
                <Label className="text-xs">Password *</Label>
                <Input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Set secure password"
                  className="text-sm"
                  required
                />
              </div>
            </div>

            {/* Professional Information */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm text-gray-700">Professional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">Specialization *</Label>
                  <Input
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleInputChange}
                    placeholder="e.g., Cardiology"
                    className="text-sm"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Qualification *</Label>
                  <Input
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleInputChange}
                    placeholder="e.g., MBBS, MD"
                    className="text-sm"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Years of Experience *</Label>
                  <Input
                    name="experience"
                    type="number"
                    value={formData.experience}
                    onChange={handleInputChange}
                    placeholder="e.g., 5"
                    className="text-sm"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">License Number *</Label>
                  <Input
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleInputChange}
                    placeholder="License number"
                    className="text-sm"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label className="text-xs">Bio</Label>
              <Textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Enter doctor's bio"
                className="text-sm min-h-20"
              />
            </div>

            {/* Consultation Details */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm text-gray-700">Consultation Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <Label className="text-xs">Consultation Fee *</Label>
                  <Input
                    name="consultationFee"
                    type="number"
                    step="0.01"
                    value={formData.consultationFee}
                    onChange={handleInputChange}
                    placeholder="e.g., 500"
                    className="text-sm"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Available From *</Label>
                  <Input
                    name="availableFrom"
                    type="time"
                    value={formData.availableFrom}
                    onChange={handleInputChange}
                    className="text-sm"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Available To *</Label>
                  <Input
                    name="availableTo"
                    type="time"
                    value={formData.availableTo}
                    onChange={handleInputChange}
                    className="text-sm"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Working Days */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm text-gray-700">Working Days</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {workingDays.map((day) => (
                  <label key={day} className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="checkbox"
                      checked={formData.workingDays.includes(day)}
                      onChange={() => handleWorkingDayChange(day)}
                      className="w-4 h-4"
                    />
                    <span>{day}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 text-sm bg-transparent"
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-sm" disabled={isLoading}>
                {isLoading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                {isLoading ? "Creating..." : "Create Doctor"}
              </Button>
            </div>
          </form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
