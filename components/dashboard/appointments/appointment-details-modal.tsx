"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

interface AppointmentDetailsModalProps {
  appointment: any | null;
  isOpen: boolean;
  onClose: () => void;
  userRole: string;
  onStatusChange?: (status: string) => void;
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

const appointmentStatuses = [
  "SCHEDULED",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
  "NO_SHOW",
  "RESCHEDULED",
];

export function AppointmentDetailsModal({
  appointment,
  isOpen,
  onClose,
  userRole,
  onStatusChange,
}: AppointmentDetailsModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("");

  if (!appointment) return null;

  const canUpdateStatus =
    userRole === "ADMIN" || (userRole === "DOCTOR" && appointment.doctorId);

  // Add defensive null checks for patient and doctor
  const patientName = appointment.patient
    ? `${appointment.patient.firstName || ""} ${appointment.patient.lastName || ""}`.trim() ||
      "Unknown Patient"
    : "Unknown Patient";

  const patientEmail = appointment.patient?.email || "No email provided";

  const doctorName = appointment.doctor
    ? `${appointment.doctor.firstName || ""} ${appointment.doctor.lastName || ""}`.trim() ||
      "Unknown Doctor"
    : "Unknown Doctor";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl">Appointment Details</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-6 w-6"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Section */}
          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">
                {appointment.service?.name || "No service assigned"}
              </h2>
              <Badge className={`${statusColorMap[appointment.status] || ""}`}>
                {appointment.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Created: {format(new Date(appointment.createdAt), "PPP p")}
            </p>
          </div>

          {/* Participants Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card p-4 rounded-lg border">
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">
                Patient
              </h3>
              <p className="font-medium">{patientName}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {patientEmail}
              </p>
            </div>

            <div className="bg-card p-4 rounded-lg border">
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">
                Doctor
              </h3>
              <p className="font-medium">{doctorName}</p>
              {appointment.doctor?.doctorProfile?.specialization && (
                <p className="text-sm text-muted-foreground mt-1">
                  {appointment.doctor.doctorProfile.specialization}
                </p>
              )}
            </div>
          </div>

          {/* Appointment Schedule */}
          <div className="bg-card p-4 rounded-lg border space-y-4">
            <h3 className="font-semibold">Appointment Schedule</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Date</span>
                <p className="font-medium">
                  {format(new Date(appointment.appointmentDate), "PPP")}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Time</span>
                <p className="font-medium">{appointment.appointmentTime}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Duration</span>
                <p className="font-medium">{appointment.duration} minutes</p>
              </div>
              {appointment.service && (
                <div>
                  <span className="text-muted-foreground">Service Fee</span>
                  <p className="font-medium">${appointment.service.price}</p>
                </div>
              )}
            </div>
          </div>

          {/* Medical Information */}
          {(appointment.reason ||
            appointment.symptoms ||
            appointment.diagnosis) && (
            <div className="bg-card p-4 rounded-lg border space-y-3">
              <h3 className="font-semibold">Medical Information</h3>
              {appointment.reason && (
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1">
                    Reason for Visit
                  </h4>
                  <p className="text-sm">{appointment.reason}</p>
                </div>
              )}
              {appointment.symptoms && (
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1">
                    Symptoms
                  </h4>
                  <p className="text-sm">{appointment.symptoms}</p>
                </div>
              )}
              {appointment.diagnosis && (
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1">
                    Diagnosis
                  </h4>
                  <p className="text-sm">{appointment.diagnosis}</p>
                </div>
              )}
            </div>
          )}

          {/* Check-in/out Info */}
          {(appointment.checkInTime || appointment.checkOutTime) && (
            <div className="bg-card p-4 rounded-lg border">
              <h3 className="font-semibold mb-3">Visit Timeline</h3>
              <div className="space-y-2 text-sm">
                {appointment.checkInTime && (
                  <p>
                    <span className="text-muted-foreground">Check-in:</span>{" "}
                    {format(new Date(appointment.checkInTime), "p")}
                  </p>
                )}
                {appointment.checkOutTime && (
                  <p>
                    <span className="text-muted-foreground">Check-out:</span>{" "}
                    {format(new Date(appointment.checkOutTime), "p")}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Status Update */}
          {canUpdateStatus && (
            <div className="bg-card p-4 rounded-lg border space-y-3">
              <h3 className="font-semibold">Update Status</h3>
              <div className="flex gap-3">
                <Select
                  value={selectedStatus}
                  onValueChange={setSelectedStatus}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select new status" />
                  </SelectTrigger>
                  <SelectContent>
                    {appointmentStatuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  onClick={() => {
                    if (selectedStatus) {
                      onStatusChange?.(selectedStatus);
                      setSelectedStatus("");
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={!selectedStatus}
                >
                  Update
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
