"use client"

import { useState, useEffect } from "react"
import { AppointmentCard } from "@/components/dashboard/appointments/appointment-card"
import { AppointmentDetailsModal } from "@/components/dashboard/appointments/appointment-details-modal"

import { useSession } from "next-auth/react"
import { Loader2 } from "lucide-react"
import { getAppointments, updateAppointmentStatus } from "@/actions/appointments"
import toast from "react-hot-toast"
import { PaginationControls } from "@/components/dashboard/bookings/pagination-controls"

export default function AppointmentsPage() {
  const { data: session } = useSession()
  const [appointments, setAppointments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedAppointment, setSelectedAppointment] = useState<any | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    fetchAppointments(currentPage)
  }, [currentPage])

  async function fetchAppointments(page: number) {
    try {
      setLoading(true)
      const response = await getAppointments(page, 10)
      if (response.error) {
        toast.error(response.error)
      } else {
        setAppointments(response.data || [])
        setTotalPages(response.pages || 1)
      }
    } catch (error) {
      toast.error("Failed to fetch appointments")
    } finally {
      setLoading(false)
    }
  }

  async function handleStatusChange(status: string) {
    if (!selectedAppointment) return
    try {
      const response = await updateAppointmentStatus(selectedAppointment.id, status)
      if (response.error) {
        toast.error(response.error)
      } else {
        toast.success( `Appointment status updated to ${status}`)
        setIsModalOpen(false)
        fetchAppointments(currentPage)
      }
    } catch (error) {
      toast.error("Failed to update appointment status")
    }
  }

  return (
    <main className="flex-1 space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Appointments</h1>
        <p className="text-muted-foreground mt-2">
          {session?.user?.role === "DOCTOR" ? "Manage your appointments" : "View your scheduled appointments"}
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : appointments.length === 0 ? (
        <div className="bg-card border rounded-lg p-12 text-center">
          <p className="text-muted-foreground text-lg">No appointments found</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
            {appointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                onViewDetails={(a) => {
                  setSelectedAppointment(a)
                  setIsModalOpen(true)
                }}
                userRole={session?.user?.role || "USER"}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          )}
        </>
      )}

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        userRole={session?.user?.role || "USER"}
        onStatusChange={handleStatusChange}
      />
    </main>
  )
}
