"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Eye } from "lucide-react";

interface AppointmentCardProps {
  appointment: any;
  onViewDetails: (appointment: any) => void;
  userRole: string;
}

const statusColorMap: { [key: string]: string } = {
  SCHEDULED: "bg-blue-100 text-blue-800",
  CONFIRMED: "bg-cyan-100 text-cyan-800",
  IN_PROGRESS: "bg-orange-100 text-orange-800",
  COMPLETED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
  NO_SHOW: "bg-gray-100 text-gray-800",
  RESCHEDULED: "bg-purple-100 text-purple-800",
};

export function AppointmentCard({
  appointment,
  onViewDetails,
  userRole,
}: AppointmentCardProps) {
  // Add defensive null checks
  const doctorName = appointment.doctor
    ? `${appointment.doctor.firstName || ""} ${appointment.doctor.lastName || ""}`.trim() ||
      "Unknown Doctor"
    : "Unknown Doctor";

  const patientName = appointment.patient
    ? `${appointment.patient.firstName || ""} ${appointment.patient.lastName || ""}`.trim() ||
      "Unknown Patient"
    : "Unknown Patient";

  return (
    <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground">
              {userRole === "DOCTOR" ? patientName : doctorName}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {appointment.service?.name || "No service assigned"}
              {appointment.doctor?.doctorProfile?.specialization && (
                <span className="ml-2">
                  • {appointment.doctor.doctorProfile.specialization}
                </span>
              )}
            </p>
          </div>
          <Badge className={`${statusColorMap[appointment.status] || ""}`}>
            {appointment.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Date</span>
            <p className="font-medium">
              {format(new Date(appointment.appointmentDate), "MMM dd, yyyy")}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground">Time</span>
            <p className="font-medium">{appointment.appointmentTime}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Duration</span>
            <p className="font-medium">{appointment.duration} min</p>
          </div>
          {appointment.service && (
            <div>
              <span className="text-muted-foreground">Service Fee</span>
              <p className="font-medium">${appointment.service.price}</p>
            </div>
          )}
        </div>

        {appointment.reason && (
          <div>
            <span className="text-muted-foreground text-sm">Reason</span>
            <p className="text-sm mt-1 text-foreground line-clamp-2">
              {appointment.reason}
            </p>
          </div>
        )}

        <div className="pt-4 border-t">
          <Button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => onViewDetails(appointment)}
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
