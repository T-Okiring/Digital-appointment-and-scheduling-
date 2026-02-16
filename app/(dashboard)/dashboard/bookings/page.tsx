"use client"

import { useState, useEffect } from "react"
import { BookingCard } from "@/components/dashboard/bookings/booking-card"
import { BookingDetailsModal } from "@/components/dashboard/bookings/booking-details-modal"

import { useSession } from "next-auth/react"
import { Loader2 } from "lucide-react"
import { getUserBookings, updateBookingStatus } from "@/actions/bookings"
import toast from "react-hot-toast"
import { PaginationControls } from "@/components/dashboard/bookings/pagination-controls"

export default function BookingsPage() {
  const { data: session } = useSession()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    fetchBookings(currentPage)
  }, [currentPage])

  async function fetchBookings(page: number) {
    try {
      setLoading(true)
      const response = await getUserBookings(page, 10)
      if (response.error) {
        toast.error( response.error)
      } else {
        setBookings(response.data || [])
        setTotalPages(response.pages || 1)
      }
    } catch (error) {
      toast.error("Failed to fetch bookings")
    } finally {
      setLoading(false)
    }
  }

  async function handleStatusChange(status: string) {
    if (!selectedBooking) return
    try {
      const response = await updateBookingStatus(selectedBooking.id, status)
      if (response.error) {
        toast.error(response.error)
      } else {
        toast.success( `Booking ${status.toLowerCase()} successfully`)
        setIsModalOpen(false)
        fetchBookings(currentPage)
      }
    } catch (error) {
      toast.error("Failed to update booking status")
    }
  }

  return (
    <main className="flex-1 space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Bookings</h1>
        <p className="text-muted-foreground mt-2">Manage and view all booking requests</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="bg-card border rounded-lg p-12 text-center">
          <p className="text-muted-foreground text-lg">No bookings found</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
            {bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onViewDetails={(b) => {
                  setSelectedBooking(b)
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

      <BookingDetailsModal
        booking={selectedBooking}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        userRole={session?.user?.role || "USER"}
        onStatusChange={handleStatusChange}
      />
    </main>
  )
}
