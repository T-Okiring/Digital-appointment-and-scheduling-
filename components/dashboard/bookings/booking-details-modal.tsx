"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"
import { X } from "lucide-react"

interface BookingDetailsModalProps {
  booking: any | null
  isOpen: boolean
  onClose: () => void
  userRole: string
  onStatusChange?: (status: string) => void
}

const statusColorMap: { [key: string]: string } = {
  PENDING: "bg-yellow-100 text-yellow-800",
  APPROVED: "bg-green-100 text-green-800",
  REJECTED: "bg-red-100 text-red-800",
  CANCELLED: "bg-gray-100 text-gray-800",
  EXPIRED: "bg-purple-100 text-purple-800",
}

export function BookingDetailsModal({ booking, isOpen, onClose, userRole, onStatusChange }: BookingDetailsModalProps) {
  if (!booking) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl">Booking Details</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-6 w-6">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Section */}
          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">{booking.service.name}</h2>
              <Badge className={`${statusColorMap[booking.status] || ""}`}>{booking.status}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">Created: {format(new Date(booking.createdAt), "PPP p")}</p>
          </div>

          {/* Patient Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card p-4 rounded-lg border">
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">Patient</h3>
              <p className="font-medium">
                {booking.patient.firstName} {booking.patient.lastName}
              </p>
              <p className="text-sm text-muted-foreground mt-2">{booking.patient.email}</p>
              <p className="text-sm text-muted-foreground">{booking.patient.phone}</p>
            </div>

            {booking.doctor && (
              <div className="bg-card p-4 rounded-lg border">
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">Doctor</h3>
                <p className="font-medium">
                  {booking.doctor.firstName} {booking.doctor.lastName}
                </p>
                {booking.doctor.doctorProfile?.specialization && (
                  <p className="text-sm text-muted-foreground mt-1">{booking.doctor.doctorProfile.specialization}</p>
                )}
              </div>
            )}
          </div>

          {/* Booking Details */}
          <div className="bg-card p-4 rounded-lg border space-y-4">
            <h3 className="font-semibold">Appointment Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Preferred Date</span>
                <p className="font-medium">{format(new Date(booking.preferredDate), "PPP")}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Preferred Time</span>
                <p className="font-medium">{booking.preferredTime || "Any time"}</p>
              </div>
              {booking.alternativeDate && (
                <div>
                  <span className="text-muted-foreground">Alternative Date</span>
                  <p className="font-medium">{format(new Date(booking.alternativeDate), "PPP")}</p>
                </div>
              )}
              {booking.alternativeTime && (
                <div>
                  <span className="text-muted-foreground">Alternative Time</span>
                  <p className="font-medium">{booking.alternativeTime}</p>
                </div>
              )}
            </div>
          </div>

          {/* Symptoms and Notes */}
          {(booking.symptoms || booking.reason || booking.notes) && (
            <div className="bg-card p-4 rounded-lg border space-y-3">
              {booking.reason && (
                <div>
                  <h4 className="font-semibold text-sm mb-1">Reason</h4>
                  <p className="text-sm">{booking.reason}</p>
                </div>
              )}
              {booking.symptoms && (
                <div>
                  <h4 className="font-semibold text-sm mb-1">Symptoms</h4>
                  <p className="text-sm">{booking.symptoms}</p>
                </div>
              )}
              {booking.notes && (
                <div>
                  <h4 className="font-semibold text-sm mb-1">Additional Notes</h4>
                  <p className="text-sm">{booking.notes}</p>
                </div>
              )}
            </div>
          )}

          {/* Rejection Reason */}
          {booking.status === "REJECTED" && booking.rejectionReason && (
            <div className="bg-red-50 dark:bg-red-950 p-4 rounded-lg border border-red-200 dark:border-red-800">
              <h4 className="font-semibold text-sm mb-2">Rejection Reason</h4>
              <p className="text-sm">{booking.rejectionReason}</p>
            </div>
          )}

          {/* Service Info */}
          <div className="bg-card p-4 rounded-lg border">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Service Fee</span>
              <span className="text-xl font-bold text-blue-600">${booking.service.price}</span>
            </div>
          </div>

          {/* Admin Actions */}
          {userRole === "ADMIN" && booking.status === "PENDING" && (
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => onStatusChange?.("APPROVED")}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                Approve
              </Button>
              <Button
                onClick={() => onStatusChange?.("REJECTED")}
                variant="outline"
                className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
              >
                Reject
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
