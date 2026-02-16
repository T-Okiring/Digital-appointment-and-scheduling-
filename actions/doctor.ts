"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/config/auth";
import { db } from "@/prisma/db";

export async function getDoctorById(doctorId: string) {
  try {
    const doctor = await db.user.findUnique({
      where: { id: doctorId, role: "DOCTOR" },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        image: true,
        status: true,
        createdAt: true,
        doctorProfile: {
          select: {
            specialization: true,
            qualification: true,
            experience: true,
            licenseNumber: true,
            bio: true,
            consultationFee: true,
            availableFrom: true,
            availableTo: true,
            workingDays: true,
          },
        },
      },
    });

    if (!doctor) {
      return { data: null, error: "Doctor not found" };
    }

    // Convert Decimal fields to numbers
    const serializedDoctor = {
      ...doctor,
      doctorProfile: doctor.doctorProfile ? {
        ...doctor.doctorProfile,
        consultationFee: doctor.doctorProfile.consultationFee.toNumber(),
      } : null,
    };

    return { data: serializedDoctor, error: null };
  } catch (error) {
    console.error("Error fetching doctor details:", error);
    return { data: null, error: "Failed to fetch doctor details" };
  }
}

export async function createAppointment(data: {
  doctorId: string;
  serviceId?: string;
  appointmentDate: string;
  appointmentTime: string;
  reason?: string;
  symptoms?: string;
  notes?: string;
}) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return {
        data: null,
        error: "Unauthorized - Please login first",
        status: 401,
      };
    }

    // Only patients can book appointments
    if (session.user.role !== "USER") {
      return {
        data: null,
        error: "Only patients can book appointments",
        status: 403,
      };
    }

    // Verify doctor exists
    const doctor = await db.user.findUnique({
      where: { id: data.doctorId, role: "DOCTOR" },
    });

    if (!doctor) {
      return { data: null, error: "Doctor not found", status: 404 };
    }

    // Parse the appointment date and time
    const appointmentDateTime = new Date(
      `${data.appointmentDate}T${data.appointmentTime}`
    );

    if (isNaN(appointmentDateTime.getTime())) {
      return { data: null, error: "Invalid date or time format", status: 400 };
    }

    // Check if appointment is in the future
    if (appointmentDateTime <= new Date()) {
      return {
        data: null,
        error: "Appointment must be scheduled for a future date and time",
        status: 400,
      };
    }

    // Create the appointment
    const appointment = await db.appointment.create({
      data: {
        patientId: session.user.id,
        doctorId: data.doctorId,
        serviceId: data.serviceId,
        appointmentDate: appointmentDateTime,
        appointmentTime: data.appointmentTime,
        status: "SCHEDULED",
        reason: data.reason,
        symptoms: data.symptoms,
        notes: data.notes,
        duration: 30, // Default 30 minutes
      },
      include: {
        doctor: {
          select: {
            firstName: true,
            lastName: true,
            doctorProfile: {
              select: { specialization: true },
            },
          },
        },
        patient: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });

    return {
      data: appointment,
      error: null,
      status: 200,
      message: "Appointment booked successfully",
    };
  } catch (error) {
    console.error("Error creating appointment:", error);
    return {
      data: null,
      error: "Failed to create appointment",
      status: 500,
    };
  }
}

export async function getAvailableSlots(doctorId: string, date: string) {
  try {
    const doctor = await db.user.findUnique({
      where: { id: doctorId },
      select: {
        doctorProfile: {
          select: {
            availableFrom: true,
            availableTo: true,
            workingDays: true,
          },
        },
      },
    });

    if (!doctor || !doctor.doctorProfile) {
      return { data: null, error: "Doctor not found" };
    }

    const profile = doctor.doctorProfile;
    const selectedDate = new Date(date);
    const dayName = selectedDate.toLocaleDateString("en-US", {
      weekday: "long",
    });

    // Check if doctor works on this day
    if (!profile.workingDays.includes(dayName)) {
      return { data: [], error: null };
    }

    // Generate time slots (30-minute intervals)
    const slots: string[] = [];
    const [startHour, startMin] = profile.availableFrom.split(":").map(Number);
    const [endHour, endMin] = profile.availableTo.split(":").map(Number);

    let currentHour = startHour;
    let currentMin = startMin;

    while (
      currentHour < endHour ||
      (currentHour === endHour && currentMin < endMin)
    ) {
      const timeStr = `${String(currentHour).padStart(2, "0")}:${String(
        currentMin
      ).padStart(2, "0")}`;

      // Check if slot is already booked
      const existingAppointment = await db.appointment.findFirst({
        where: {
          doctorId,
          appointmentDate: {
            gte: new Date(`${date}T00:00:00`),
            lt: new Date(`${date}T23:59:59`),
          },
          appointmentTime: timeStr,
          status: { not: "CANCELLED" },
        },
      });

      if (!existingAppointment) {
        slots.push(timeStr);
      }

      currentMin += 30;
      if (currentMin >= 60) {
        currentHour += 1;
        currentMin = 0;
      }
    }

    return { data: slots, error: null };
  } catch (error) {
    console.error("Error getting available slots:", error);
    return { data: null, error: "Failed to fetch available slots" };
  }
}
