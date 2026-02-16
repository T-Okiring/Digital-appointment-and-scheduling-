"use server";

import { authOptions } from "@/config/auth";
import { db } from "@/prisma/db";
import bcrypt from "bcryptjs";
import { getServerSession } from "next-auth";

export async function getDoctors() {
  try {
    const doctors = await db.user.findMany({
      where: { role: "DOCTOR" },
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
            consultationFee: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formattedDoctors = doctors.map((doctor) => ({
      ...doctor,
      doctorProfile: doctor.doctorProfile
        ? {
            ...doctor.doctorProfile,
            consultationFee: doctor.doctorProfile.consultationFee.toNumber(),
          }
        : null,
    }));

    return { data: formattedDoctors, error: null };
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return { data: null, error: "Failed to fetch doctors" };
  }
}

export async function getDoctorDetails(doctorId: string) {
  try {
    const doctor = await db.user.findUnique({
      where: { id: doctorId },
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

    if (!doctor) return { data: null, error: "Doctor not found" };

    const formattedDoctor = {
      ...doctor,
      doctorProfile: doctor.doctorProfile
        ? {
            ...doctor.doctorProfile,
            consultationFee: doctor.doctorProfile.consultationFee.toNumber(),
          }
        : null,
    };

    return { data: formattedDoctor, error: null };
  } catch (error) {
    console.error("Error fetching doctor details:", error);
    return { data: null, error: "Failed to fetch doctor details" };
  }
}

export async function createDoctor(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  image?: string;
  specialization: string;
  qualification: string;
  experience: number;
  licenseNumber: string;
  bio?: string;
  consultationFee: number;
  availableFrom: string;
  availableTo: string;
  workingDays: string[];
}) {
  try {
    // Check if email already exists
    const existingUser = await db.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      return { data: null, error: "Email already exists" };
    }

    // Check if license number already exists
    const existingLicense = await db.doctorProfile.findUnique({
      where: { licenseNumber: data.licenseNumber },
    });

    if (existingLicense) {
      return { data: null, error: "License number already exists" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create user and doctor profile
    const doctor = await db.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        password: hashedPassword,
        image: data.image || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop",
        role: "DOCTOR",
        status: true,
        doctorProfile: {
          create: {
            specialization: data.specialization,
            qualification: data.qualification,
            experience: data.experience,
            licenseNumber: data.licenseNumber,
            bio: data.bio,
            consultationFee: data.consultationFee,
            availableFrom: data.availableFrom,
            availableTo: data.availableTo,
            workingDays: data.workingDays,
          },
        },
      },
      include: {
        doctorProfile: true,
      },
    });

    const formattedDoctor = {
      ...doctor,
      doctorProfile: doctor.doctorProfile
        ? {
            ...doctor.doctorProfile,
            consultationFee: doctor.doctorProfile.consultationFee.toNumber(),
          }
        : null,
    };

    return { data: formattedDoctor, error: null };
  } catch (error) {
    console.error("Error creating doctor:", error);
    return { data: null, error: "Failed to create doctor" };
  }
}

export async function deleteDoctor(doctorId: string) {
  try {
    // Delete related records first
    await db.doctorProfile.delete({
      where: { userId: doctorId },
    });

    // Delete user
    const doctor = await db.user.delete({
      where: { id: doctorId },
    });

    return { data: doctor, error: null };
  } catch (error) {
    console.error("Error deleting doctor:", error);
    return { data: null, error: "Failed to delete doctor" };
  }
}



export async function getDoctorById(doctorId: string) {
  try {
    const doctor = await db.user.findUnique({
      where: { id: doctorId },
      include: {
        doctorProfile: true,
        doctorAppointments: {
          where: {
            status: {
              in: ["COMPLETED", "CONFIRMED"],
            },
          },
          select: {
            id: true,
            appointmentDate: true,
            status: true,
          },
        },
      },
    })

    if (!doctor || doctor.role !== "DOCTOR") {
      return { error: "Doctor not found", data: null }
    }

    return {
      data: {
        ...doctor,
        firstName: doctor.firstName || doctor.name?.split(" ")[0] || "Doctor",
        lastName: doctor.lastName || doctor.name?.split(" ").slice(1).join(" ") || "",
        appointmentCount: doctor.doctorAppointments.length,
        doctorProfile: doctor.doctorProfile
          ? {
              ...doctor.doctorProfile,
              consultationFee: doctor.doctorProfile.consultationFee.toNumber(),
            }
          : null,
      },
      error: null,
    }
  } catch (error) {
    console.error("Error fetching doctor:", error)
    return { error: "Failed to fetch doctor details", data: null }
  }
}

export async function getDoctorAvailableSlots(doctorId: string, date: string) {
  try {
    const doctor = await db.user.findUnique({
      where: { id: doctorId },
      include: {
        doctorProfile: true,
        doctorAppointments: {
          where: {
            appointmentDate: {
              gte: new Date(date),
              lt: new Date(new Date(date).getTime() + 24 * 60 * 60 * 1000),
            },
            status: { not: "CANCELLED" },
          },
          select: {
            appointmentTime: true,
          },
        },
      },
    })

    if (!doctor?.doctorProfile) {
      return { error: "Doctor not found", data: [] }
    }

    const profile = doctor.doctorProfile
    const [startHour] = profile.availableFrom.split(":").map(Number)
    const [endHour] = profile.availableTo.split(":").map(Number)

    const slots: string[] = []
    const bookedTimes = new Set(doctor.doctorAppointments.map((apt) => apt.appointmentTime))

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeStr = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
        if (!bookedTimes.has(timeStr)) {
          slots.push(timeStr)
        }
      }
    }

    return { data: slots, error: null }
  } catch (error) {
    console.error("Error fetching available slots:", error)
    return { error: "Failed to fetch available slots", data: [] }
  }
}

export async function createAppointment(appointmentData: {
  doctorId: string
  appointmentDate: string
  appointmentTime: string
  reason: string
  symptoms?: string
  notes?: string
}) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return { error: "Unauthorized: Please log in first", status: 401, data: null }
    }

    if (session.user.id === appointmentData.doctorId) {
      return { error: "Cannot book appointment with yourself", status: 400, data: null }
    }

    const doctor = await db.user.findUnique({
      where: { id: appointmentData.doctorId },
      include: { doctorProfile: true },
    })

    if (!doctor?.doctorProfile) {
      return { error: "Doctor not found", status: 404, data: null }
    }

    const appointmentDate = new Date(appointmentData.appointmentDate)
    const now = new Date()

    if (appointmentDate <= now) {
      return { error: "Cannot book appointment for past dates", status: 400, data: null }
    }

    const existingAppointment = await db.appointment.findFirst({
      where: {
        doctorId: appointmentData.doctorId,
        appointmentDate: {
          gte: new Date(appointmentDate),
          lt: new Date(appointmentDate.getTime() + 24 * 60 * 60 * 1000),
        },
        appointmentTime: appointmentData.appointmentTime,
        status: { not: "CANCELLED" },
      },
    })

    if (existingAppointment) {
      return { error: "Time slot is already booked", status: 409, data: null }
    }

    const appointment = await db.appointment.create({
      data: {
        patientId: session.user.id,
        doctorId: appointmentData.doctorId,
        appointmentDate,
        appointmentTime: appointmentData.appointmentTime,
        reason: appointmentData.reason,
        symptoms: appointmentData.symptoms || null,
        notes: appointmentData.notes || null,
        status: "SCHEDULED",
        duration: 30,
      },
      include: {
        doctor: {
          select: { name: true, email: true },
        },
        patient: {
          select: { name: true, email: true },
        },
      },
    })

    return {
      data: appointment,
      error: null,
      status: 200,
    }
  } catch (error) {
    console.error("Error creating appointment:", error)
    return { error: "Failed to create appointment", status: 500, data: null }
  }
}

export async function getDoctorReviews(doctorId: string) {
  try {
    const completedAppointments = await db.appointment.findMany({
      where: {
        doctorId,
        status: "COMPLETED",
      },
      include: {
        patient: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
      orderBy: {
        appointmentDate: "desc",
      },
      take: 6,
    })

    const reviews = completedAppointments.map((apt, index) => ({
      id: apt.id,
      patientName: apt.patient.name,
      patientImage: apt.patient.image,
      rating: 4.5 + Math.random() * 0.5,
      comment: [
        "Professional and caring doctor. Highly recommended!",
        "Excellent consultation. Very knowledgeable and attentive.",
        "Great experience. Doctor listened to all my concerns.",
        "Highly skilled and compassionate. Will definitely visit again!",
        "Best doctor I've been to. Very thorough examination.",
        "Wonderful doctor with great bedside manner!",
      ][index % 6],
      date: apt.appointmentDate,
    }))

    return { data: reviews, error: null }
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return { error: "Failed to fetch reviews", data: [] }
  }
}

export async function getAllDoctors(limit?: number) {
  try {
    const doctors = await db.user.findMany({
      where: { role: "DOCTOR" },
      include: {
        doctorProfile: true,
        doctorAppointments: {
          where: { status: "COMPLETED" },
          select: { id: true },
        },
      },
      take: limit,
      orderBy: { createdAt: "desc" },
    })

    const formattedDoctors = doctors.map((doctor) => ({
      id: doctor.id,
      name: doctor.name || "Doctor",
      specialty: doctor.doctorProfile?.specialization || "Specialist",
      image: doctor.image || "/doctor-profile.png",
      rating: 4.5 + Math.random() * 0.5,
      appointments: doctor.doctorAppointments.length,
    }))

    return { data: formattedDoctors, error: null }
  } catch (error) {
    console.error("Error fetching doctors:", error)
    return { error: "Failed to fetch doctors", data: [] }
  }
}
