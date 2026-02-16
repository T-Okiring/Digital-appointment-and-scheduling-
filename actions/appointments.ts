"use server";

import { db } from "@/prisma/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/config/auth";

export async function getAppointments(page = 1, limit = 10) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return { data: null, error: "Unauthorized" };

    const skip = (page - 1) * limit;

    if (session.user.role === "ADMIN") {
      // Admin gets all appointments
      const [appointments, total] = await Promise.all([
        db.appointment.findMany({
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
          orderBy: { appointmentDate: "desc" },
        }),
        db.appointment.count(),
      ]);

      // Convert Decimal fields to numbers
      const serializedAppointments = appointments.map((apt) => ({
        ...apt,
        service: apt.service ? {
          ...apt.service,
          price: apt.service.price.toNumber(),
        } : null,
      }));

      return {
        data: serializedAppointments,
        total,
        pages: Math.ceil(total / limit),
        error: null,
      };
    } else if (session.user.role === "DOCTOR") {
      // Doctors get their appointments
      const [appointments, total] = await Promise.all([
        db.appointment.findMany({
          where: { doctorId: session.user.id },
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
            service: {
              select: { id: true, name: true, price: true },
            },
          },
          orderBy: { appointmentDate: "desc" },
        }),
        db.appointment.count({ where: { doctorId: session.user.id } }),
      ]);

      // Convert Decimal fields to numbers
      const serializedAppointments = appointments.map((apt) => ({
        ...apt,
        service: apt.service ? {
          ...apt.service,
          price: apt.service.price.toNumber(),
        } : null,
      }));

      return {
        data: serializedAppointments,
        total,
        pages: Math.ceil(total / limit),
        error: null,
      };
    } else {
      // Patients get their appointments
      const [appointments, total] = await Promise.all([
        db.appointment.findMany({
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
          orderBy: { appointmentDate: "desc" },
        }),
        db.appointment.count({ where: { patientId: session.user.id } }),
      ]);

      // Convert Decimal fields to numbers
      const serializedAppointments = appointments.map((apt) => ({
        ...apt,
        service: apt.service ? {
          ...apt.service,
          price: apt.service.price.toNumber(),
        } : null,
      }));

      return {
        data: serializedAppointments,
        total,
        pages: Math.ceil(total / limit),
        error: null,
      };
    }
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return {
      data: null,
      total: 0,
      pages: 0,
      error: "Failed to fetch appointments",
    };
  }
}

export async function getAppointmentById(appointmentId: string) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return { data: null, error: "Unauthorized" };

    const appointment = await db.appointment.findUnique({
      where: { id: appointmentId },
      include: {
        patient: true,
        doctor: {
          include: {
            doctorProfile: true,
          },
        },
        service: true,
        prescription: true,
        medicalRecord: true,
      },
    });

    if (!appointment) return { data: null, error: "Appointment not found" };

    // Check authorization
    if (
      session.user.role !== "ADMIN" &&
      appointment.patientId !== session.user.id &&
      appointment.doctorId !== session.user.id
    ) {
      return { data: null, error: "Unauthorized" };
    }

    // Convert Decimal fields to numbers
    const serializedAppointment = {
      ...appointment,
      service: appointment.service ? {
        ...appointment.service,
        price: appointment.service.price.toNumber(),
      } : null,
      doctor: {
        ...appointment.doctor,
        doctorProfile: appointment.doctor.doctorProfile ? {
          ...appointment.doctor.doctorProfile,
          consultationFee: appointment.doctor.doctorProfile.consultationFee.toNumber(),
        } : null,
      },
    };

    return { data: serializedAppointment, error: null };
  } catch (error) {
    console.error("Error fetching appointment:", error);
    return { data: null, error: "Failed to fetch appointment" };
  }
}

export async function updateAppointmentStatus(
  appointmentId: string,
  status: string
) {
  try {
    const session = await getServerSession(authOptions);
    if (
      !session ||
      (session.user.role !== "ADMIN" && session.user.role !== "DOCTOR")
    )
      return { data: null, error: "Unauthorized" };

    const appointment = await db.appointment.update({
      where: { id: appointmentId },
      data: { status: status as any },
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

    // Convert Decimal fields to numbers
    const serializedAppointment = {
      ...appointment,
      service: appointment.service ? {
        ...appointment.service,
        price: appointment.service.price.toNumber(),
      } : null,
      doctor: {
        ...appointment.doctor,
        doctorProfile: appointment.doctor.doctorProfile ? {
          ...appointment.doctor.doctorProfile,
          consultationFee: appointment.doctor.doctorProfile.consultationFee.toNumber(),
        } : null,
      },
    };

    return { data: serializedAppointment, error: null };
  } catch (error) {
    console.error("Error updating appointment status:", error);
    return { data: null, error: "Failed to update appointment status" };
  }
}
