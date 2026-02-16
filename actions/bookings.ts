"use server";

import { db } from "@/prisma/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/config/auth";

export async function getUserBookings(page = 1, limit = 10) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return { data: null, error: "Unauthorized" };

    const skip = (page - 1) * limit;

    if (session.user.role === "ADMIN") {
      // Admin gets all bookings
      const [bookings, total] = await Promise.all([
        db.booking.findMany({
          skip,
          take: limit,
          include: {
            patient: {
              select: {
                id: true,
                name: true,
                firstName: true,
                lastName: true,
                email: true,
                image: true,
              },
            },
            doctor: {
              select: {
                id: true,
                name: true,
                firstName: true,
                lastName: true,
                image: true,
                doctorProfile: {
                  select: { specialization: true },
                },
              },
            },
            service: {
              select: { id: true, name: true, price: true },
            },
          },
          orderBy: { createdAt: "desc" },
        }),
        db.booking.count(),
      ]);

      const formattedBookings = bookings.map((booking) => ({
        ...booking,
        service: {
          ...booking.service,
          price: booking.service.price.toNumber(),
        },
      }));

      return {
        data: formattedBookings,
        total,
        pages: Math.ceil(total / limit),
        error: null,
      };
    } else {
      // Patients get only their bookings
      const [bookings, total] = await Promise.all([
        db.booking.findMany({
          where: { patientId: session.user.id },
          skip,
          take: limit,
          include: {
            doctor: {
              select: {
                id: true,
                name: true,
                firstName: true,
                lastName: true,
                image: true,
                doctorProfile: {
                  select: { specialization: true },
                },
              },
            },
            service: {
              select: { id: true, name: true, price: true },
            },
          },
          orderBy: { createdAt: "desc" },
        }),
        db.booking.count({ where: { patientId: session.user.id } }),
      ]);

      const formattedBookings = bookings.map((booking) => ({
        ...booking,
        service: {
          ...booking.service,
          price: booking.service.price.toNumber(),
        },
      }));

      return {
        data: formattedBookings,
        total,
        pages: Math.ceil(total / limit),
        error: null,
      };
    }
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return {
      data: null,
      total: 0,
      pages: 0,
      error: "Failed to fetch bookings",
    };
  }
}

export async function getBookingById(bookingId: string) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return { data: null, error: "Unauthorized" };

    const booking = await db.booking.findUnique({
      where: { id: bookingId },
      include: {
        patient: true,
        doctor: {
          include: {
            doctorProfile: true,
          },
        },
        service: true,
      },
    });

    if (!booking) return { data: null, error: "Booking not found" };

    // Check authorization
    if (
      session.user.role !== "ADMIN" &&
      booking.patientId !== session.user.id
    ) {
      return { data: null, error: "Unauthorized" };
    }

    const formattedBooking = {
      ...booking,
      service: {
        ...booking.service,
        price: booking.service.price.toNumber(),
      },
      doctor: booking.doctor
        ? {
            ...booking.doctor,
            doctorProfile: booking.doctor.doctorProfile
              ? {
                  ...booking.doctor.doctorProfile,
                  consultationFee:
                    booking.doctor.doctorProfile.consultationFee.toNumber(),
                }
              : null,
          }
        : null,
    };

    return { data: formattedBooking, error: null };
  } catch (error) {
    console.error("Error fetching booking:", error);
    return { data: null, error: "Failed to fetch booking" };
  }
}

export async function updateBookingStatus(
  bookingId: string,
  status: string,
  rejectionReason?: string
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN")
      return { data: null, error: "Unauthorized" };

    const booking = await db.booking.update({
      where: { id: bookingId },
      data: {
        status: status as any,
        rejectionReason: status === "REJECTED" ? rejectionReason : null,
      },
      include: {
        patient: true,
        doctor: {
          include: {
            doctorProfile: true,
          },
        },
        service: true,
      },
    });

    const formattedBooking = {
      ...booking,
      service: {
        ...booking.service,
        price: booking.service.price.toNumber(),
      },
      doctor: booking.doctor
        ? {
            ...booking.doctor,
            doctorProfile: booking.doctor.doctorProfile
              ? {
                  ...booking.doctor.doctorProfile,
                  consultationFee:
                    booking.doctor.doctorProfile.consultationFee.toNumber(),
                }
              : null,
          }
        : null,
    };

    return { data: formattedBooking, error: null };
  } catch (error) {
    console.error("Error updating booking status:", error);
    return { data: null, error: "Failed to update booking status" };
  }
}
