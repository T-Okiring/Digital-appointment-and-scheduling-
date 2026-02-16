"use server";

import { db } from "@/prisma/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/config/auth";
import { revalidatePath } from "next/cache";

interface CreateBookingData {
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  reason?: string;
  symptoms?: string;
  notes?: string;
}

export async function createBooking(data: CreateBookingData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return {
        error: "Unauthorized - please login first",
        status: 401,
        data: null,
      };
    }

    const service = await db.service.findUnique({
      where: { id: data.serviceId },
    });

    if (!service) {
      return {
        error: "Service not found",
        status: 404,
        data: null,
      };
    }

    const booking = await db.booking.create({
      data: {
        patientId: session.user.id,
        serviceId: data.serviceId,
        preferredDate: new Date(data.preferredDate),
        preferredTime: data.preferredTime,
        reason: data.reason,
        symptoms: data.symptoms,
        notes: data.notes,
        status: "PENDING",
      },
      include: {
        service: true,
        patient: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    revalidatePath("/services/[id]");

    // Convert Decimal fields to numbers
    const serializedBooking = {
      ...booking,
      service: {
        ...booking.service,
        price: booking.service.price.toNumber(),
      },
    };

    return {
      error: null,
      status: 200,
      data: serializedBooking,
    };
  } catch (error) {
    console.error("Error creating booking:", error);
    return {
      error: "Failed to create booking",
      status: 500,
      data: null,
    };
  }
}

export async function getServiceDoctors(serviceId: string) {
  try {
    const appointments = await db.appointment.findMany({
      where: { serviceId },
      select: {
        doctorId: true,
      },
      distinct: ["doctorId"],
    });

    const uniqueDoctorIds = appointments.map((apt) => apt.doctorId);

    // Get unique doctors with their profiles - using only SELECT
    const doctors = await db.user.findMany({
      where: {
        id: { in: uniqueDoctorIds },
        role: "DOCTOR",
      },
      select: {
        id: true,
        name: true,
        firstName: true,
        lastName: true,
        image: true,
        email: true,
        doctorProfile: {
          select: {
            specialization: true,
            experience: true,
            bio: true,
            consultationFee: true,
          },
        },
      },
    });

    const formattedDoctors = doctors.map((doctor) => ({
      id: doctor.id,
      name: doctor.name,
      firstName: doctor.firstName,
      lastName: doctor.lastName,
      image: doctor.image,
      email: doctor.email,
      specialization: doctor.doctorProfile?.specialization || "",
      experience: doctor.doctorProfile?.experience || 0,
      bio: doctor.doctorProfile?.bio,
      consultationFee: doctor.doctorProfile?.consultationFee ? doctor.doctorProfile.consultationFee.toNumber().toString() : "0",
    }));

    return {
      error: null,
      status: 200,
      data: formattedDoctors,
    };
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return {
      error: "Failed to fetch doctors",
      status: 500,
      data: null,
    };
  }
}
