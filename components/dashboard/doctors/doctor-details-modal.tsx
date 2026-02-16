"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"

interface DoctorDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  doctorData: any
}

export default function DoctorDetailsModal({ isOpen, onClose, doctorData }: DoctorDetailsModalProps) {
  if (!doctorData) return null

  const { firstName, lastName, email, phone, image, status, doctorProfile, createdAt } = doctorData

  // Convert consultationFee to number if it's a Decimal object
  const consultationFee = doctorProfile?.consultationFee 
    ? (typeof doctorProfile.consultationFee === 'object' && 'toNumber' in doctorProfile.consultationFee)
      ? doctorProfile.consultationFee.toNumber()
      : Number(doctorProfile.consultationFee)
    : 0

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg">Doctor Details</DialogTitle>
          <DialogDescription className="text-sm">View doctor's profile information</DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh]">
          <div className="space-y-4 p-4">
            {/* Basic Info */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-gray-700">Personal Information</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500 text-xs">First Name</p>
                  <p className="font-medium">{firstName}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Last Name</p>
                  <p className="font-medium">{lastName}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Email</p>
                  <p className="font-medium break-all">{email}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Phone</p>
                  <p className="font-medium">{phone || "N/A"}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Status</p>
                  <Badge
                    className={status ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                    variant="outline"
                  >
                    {status ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Joined</p>
                  <p className="font-medium text-sm">{new Date(createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            {/* Professional Info */}
            {doctorProfile && (
              <div className="space-y-3 border-t pt-4">
                <h3 className="font-semibold text-sm text-gray-700">Professional Information</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs">Specialization</p>
                    <p className="font-medium">{doctorProfile.specialization}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Qualification</p>
                    <p className="font-medium">{doctorProfile.qualification}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Experience</p>
                    <p className="font-medium">{doctorProfile.experience} years</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">License Number</p>
                    <p className="font-medium">{doctorProfile.licenseNumber}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Consultation Fee</p>
                    <p className="font-medium">₹{consultationFee.toFixed(2)}</p>
                  </div>
                </div>

                {doctorProfile.bio && (
                  <div className="border-t pt-3">
                    <p className="text-gray-500 text-xs mb-1">Bio</p>
                    <p className="text-sm text-gray-700">{doctorProfile.bio}</p>
                  </div>
                )}

                {/* Availability */}
                {(doctorProfile.availableFrom || doctorProfile.availableTo || doctorProfile.workingDays) && (
                  <div className="border-t pt-3">
                    <p className="text-gray-500 text-xs mb-2">Availability</p>
                    {(doctorProfile.availableFrom && doctorProfile.availableTo) && (
                      <div className="flex gap-2 flex-wrap">
                        <span className="text-sm bg-blue-50 text-blue-700 px-2 py-1 rounded">
                          {doctorProfile.availableFrom} - {doctorProfile.availableTo}
                        </span>
                      </div>
                    )}
                    {doctorProfile.workingDays && Array.isArray(doctorProfile.workingDays) && doctorProfile.workingDays.length > 0 && (
                      <p className="text-xs text-gray-600 mt-2">Working: {doctorProfile.workingDays.join(", ")}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}