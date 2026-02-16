import { PrismaClient, UserRole } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Start seeding...");

  // Create Admin User
  const hashedPassword = await hash("Test@2025", 12);

  const admin = await prisma.user.upsert({
    where: { email: "timothy@gmail.com" },
    update: {},
    create: {
      name: "Okirig Timothy",
      firstName: "Okirig",
      lastName: "Timothy",
      email: "timothy@gmail.com",
      phone: "+256700000000",
      password: hashedPassword,
      role: UserRole.ADMIN,
      isVerfied: true,
      status: true,
      emailVerified: new Date(),
    },
  });

  console.log(`Admin created: ${admin.email}`);

  // Create sample categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "general-consultation" },
      update: {},
      create: {
        title: "General Consultation",
        slug: "general-consultation",
        description: "General medical consultation and checkup",
        imageUrl:
          "https://img.freepik.com/free-photo/stethoscope-lying-medical-form-clipboard_93675-128922.jpg?uid=R94785283&ga=GA1.1.1341149691.1749741454&semt=ais_hybrid&w=740&q=80",
      },
    }),
    prisma.category.upsert({
      where: { slug: "dental-care" },
      update: {},
      create: {
        title: "Dental Care",
        slug: "dental-care",
        description: "Dental checkup and treatment",
        imageUrl: "/images/categories/dental.jpg",
      },
    }),
    prisma.category.upsert({
      where: { slug: "pediatrics" },
      update: {},
      create: {
        title: "Pediatrics",
        slug: "pediatrics",
        description: "Child healthcare and treatment",
        imageUrl: "/images/categories/pediatrics.jpg",
      },
    }),
  ]);

  console.log(`Created ${categories.length} categories`);

  // Create sample services
  const services = await Promise.all([
    prisma.service.upsert({
      where: { slug: "general-checkup" },
      update: {},
      
      create: {
        name: "General Health Checkup",
        slug: "general-checkup",
        description:
          "Comprehensive health checkup including vital signs and basic tests",
        price: 50000,
        duration: 30,
        isActive: true,
        categoryId: categories[0].id,
      },
    }),
    prisma.service.upsert({
      where: { slug: "specialist-consultation" },
      update: {},
      create: {
        name: "Specialist Consultation",
        slug: "specialist-consultation",
        description: "Consultation with medical specialists",
        price: 100000,
        duration: 45,
        isActive: true,
        categoryId: categories[0].id,
      },
    }),
    prisma.service.upsert({
      where: { slug: "dental-cleaning" },
      update: {},
      create: {
        name: "Dental Cleaning",
        slug: "dental-cleaning",
        description: "Professional dental cleaning and oral hygiene",
        price: 75000,
        duration: 60,
        isActive: true,
        categoryId: categories[1].id,
      },
    }),
    prisma.service.upsert({
      where: { slug: "child-vaccination" },
      update: {},
      create: {
        name: "Child Vaccination",
        slug: "child-vaccination",
        description: "Routine and special vaccinations for children",
        price: 40000,
        duration: 20,
        isActive: true,
        categoryId: categories[2].id,
      },
    }),
  ]);

  console.log(`Created ${services.length} services`);

  // Create sample doctors
  const doctorPassword = await hash("Doctor@2025", 12);

  const doctor1 = await prisma.user.upsert({
    where: { email: "dr.sarah@hospital.com" },
    update: {},
    create: {
      name: "Dr. Sarah Johnson",
      firstName: "Sarah",
      lastName: "Johnson",
      email: "dr.sarah@hospital.com",
      phone: "+256701000001",
      password: doctorPassword,
      role: UserRole.DOCTOR,
      isVerfied: true,
      status: true,
      emailVerified: new Date(),
      doctorProfile: {
        create: {
          specialization: "General Medicine",
          qualification: "MBBS, MD",
          experience: 8,
          licenseNumber: "MED-2015-001234",
          bio: "Experienced general practitioner with focus on preventive care",
          consultationFee: 50000,
          availableFrom: "09:00",
          availableTo: "17:00",
          workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        },
      },
    },
  });

  const doctor2 = await prisma.user.upsert({
    where: { email: "dr.james@hospital.com" },
    update: {},
    create: {
      name: "Dr. James Williams",
      firstName: "James",
      lastName: "Williams",
      email: "dr.james@hospital.com",
      phone: "+256701000002",
      password: doctorPassword,
      role: UserRole.DOCTOR,
      isVerfied: true,
      status: true,
      emailVerified: new Date(),
      doctorProfile: {
        create: {
          specialization: "Pediatrics",
          qualification: "MBBS, DCH",
          experience: 12,
          licenseNumber: "MED-2011-005678",
          bio: "Specialist in child healthcare and development",
          consultationFee: 75000,
          availableFrom: "08:00",
          availableTo: "16:00",
          workingDays: ["Monday", "Wednesday", "Friday", "Saturday"],
        },
      },
    },
  });

  console.log(`Created doctors: ${doctor1.email}, ${doctor2.email}`);

  // Create sample patient
  const patientPassword = await hash("Patient@2025", 12);

  const patient = await prisma.user.upsert({
    where: { email: "patient@example.com" },
    update: {},
    create: {
      name: "John Doe",
      firstName: "John",
      lastName: "Doe",
      email: "patient@example.com",
      phone: "+256702000001",
      password: patientPassword,
      role: UserRole.USER,
      isVerfied: true,
      status: true,
      emailVerified: new Date(),
    },
  });

  console.log(`Created patient: ${patient.email}`);

  // Create sample bookings
  const booking1 = await prisma.booking.create({
    data: {
      patientId: patient.id,
      doctorId: doctor1.id,
      serviceId: services[0].id,
      preferredDate: new Date(new Date().setDate(new Date().getDate() + 3)),
      preferredTime: "10:00",
      reason: "Regular health checkup",
      symptoms: "Feeling tired lately, want to get checked",
      status: "PENDING",
    },
  });

  console.log(`Created sample booking: ${booking1.id}`);

  // Create a confirmed appointment (approved booking)
  const appointment1 = await prisma.appointment.create({
    data: {
      patientId: patient.id,
      doctorId: doctor1.id,
      serviceId: services[1].id,
      appointmentDate: new Date(new Date().setDate(new Date().getDate() + 5)),
      appointmentTime: "14:00",
      duration: 45,
      status: "CONFIRMED",
      reason: "Follow-up consultation",
      symptoms: "Previous health concern follow-up",
    },
  });

  console.log(`Created sample appointment: ${appointment1.id}`);

  console.log("Seeding finished.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
