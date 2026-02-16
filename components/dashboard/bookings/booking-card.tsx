"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"
import { Eye } from "lucide-react"

interface BookingCardProps {
  booking: any
  onViewDetails: (booking: any) => void
  userRole: string
}

const statusColorMap: { [key: string]: string } = {
  PENDING: "bg-yellow-100 text-yellow-800",
  APPROVED: "bg-green-100 text-green-800",
  REJECTED: "bg-red-100 text-red-800",
  CANCELLED: "bg-gray-100 text-gray-800",
  EXPIRED: "bg-purple-100 text-purple-800",
}

export function BookingCard({ booking, onViewDetails, userRole }: BookingCardProps) {
  const doctorName = booking.doctor ? `${booking.doctor.firstName} ${booking.doctor.lastName}` : "Any Available"

  return (
    <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground">{booking.service.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {userRole === "ADMIN" && (
                <>
                  Patient:{" "}
                  <span className="font-medium">
                    {booking.patient.firstName} {booking.patient.lastName}
                  </span>
                </>
              )}
              {userRole !== "ADMIN" && booking.doctor && (
                <>
                  Doctor: <span className="font-medium">{doctorName}</span>
                </>
              )}
            </p>
          </div>
          <Badge className={`${statusColorMap[booking.status] || ""}`}>{booking.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Preferred Date</span>
            <p className="font-medium">{format(new Date(booking.preferredDate), "MMM dd, yyyy")}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Preferred Time</span>
            <p className="font-medium">{booking.preferredTime || "Any"}</p>
          </div>
        </div>

        {booking.symptoms && (
          <div>
            <span className="text-muted-foreground text-sm">Symptoms</span>
            <p className="text-sm mt-1 text-foreground line-clamp-2">{booking.symptoms}</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t">
          <span className="text-sm font-medium">${booking.service.price}</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(booking)}
            className="border-blue-500 text-blue-600 hover:bg-blue-50"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
