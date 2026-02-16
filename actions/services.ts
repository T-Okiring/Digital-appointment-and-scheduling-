"use server";

import { db } from "@/prisma/db";
import { revalidatePath } from "next/cache";
import Decimal from "decimal.js";

interface CreateServiceData {
  name: string;
  slug: string;
  description?: string;
  price: number;
  duration: number;
  imageUrl?: string;
  categoryId?: string;
  isActive: boolean;
}

interface UpdateServiceData extends CreateServiceData {
  id: string;
}

export async function createService(data: CreateServiceData) {
  try {
    const existingService = await db.service.findUnique({
      where: { slug: data.slug },
    });

    if (existingService) {
      return {
        error: "Service slug already exists",
        status: 409,
        data: null,
      };
    }

    const newService = await db.service.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: new Decimal(data.price),
        duration: data.duration,
        imageUrl: data.imageUrl || "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1000&auto=format&fit=crop",
        categoryId: data.categoryId || null,
        isActive: data.isActive,
      },
      include: {
        category: true,
      },
    });

    revalidatePath("/dashboard/services");

    const serializedService = {
      ...newService,
      price: newService.price.toNumber(),
    };

    return {
      error: null,
      status: 200,
      data: serializedService,
    };
  } catch (error) {
    console.error("Error creating service:", error);
    return {
      error: "Failed to create service",
      status: 500,
      data: null,
    };
  }
}

export async function getServices() {
  try {
    const services = await db.service.findMany({
      include: {
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const formattedServices = services.map((service) => ({
      ...service,
      price: service.price.toNumber(), // Convert Decimal to number
    }));

    return {
      error: null,
      status: 200,
      data: formattedServices,
    };
  } catch (error) {
    console.error("Error fetching services:", error);
    return {
      error: "Failed to fetch services",
      status: 500,
      data: null,
    };
  }
}

export async function getServiceById(id: string) {
  try {
    const service = await db.service.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    if (!service) {
      return {
        error: "Service not found",
        status: 404,
        data: null,
      };
    }

    // Serialize the data to match your interface
    const serializedService = {
      ...service,
      price: service.price.toNumber(), // Convert Decimal to number
      createdAt: service.createdAt.toISOString(), // Optional: serialize dates
      updatedAt: service.updatedAt.toISOString(), // Optional: serialize dates
      category: service.category
        ? {
            ...service.category,
            createdAt: service.category.createdAt.toISOString(),
            updatedAt: service.category.updatedAt?.toISOString() || null,
          }
        : null,
    };

    return {
      error: null,
      status: 200,
      data: serializedService,
    };
  } catch (error) {
    console.error("Error fetching service:", error);
    return {
      error: "Failed to fetch service",
      status: 500,
      data: null,
    };
  }
}

export async function updateService(data: UpdateServiceData) {
  try {
    const existingService = await db.service.findUnique({
      where: { id: data.id },
    });

    if (!existingService) {
      return {
        error: "Service not found",
        status: 404,
        data: null,
      };
    }

    const slugExists = await db.service.findFirst({
      where: {
        slug: data.slug,
        id: { not: data.id },
      },
    });

    if (slugExists) {
      return {
        error: "Service slug already exists",
        status: 409,
        data: null,
      };
    }

    const updatedService = await db.service.update({
      where: { id: data.id },
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: new Decimal(data.price),
        duration: data.duration,
        imageUrl: data.imageUrl,
        categoryId: data.categoryId || null,
        isActive: data.isActive,
      },
      include: {
        category: true,
      },
    });

    const serializedService = {
      ...updatedService,
      price: updatedService.price.toNumber(),
    };

    revalidatePath("/dashboard/services");
    return {
      error: null,
      status: 200,
      data: serializedService,
    };
  } catch (error) {
    console.error("Error updating service:", error);
    return {
      error: "Failed to update service",
      status: 500,
      data: null,
    };
  }
}

export async function deleteService(id: string) {
  try {
    const service = await db.service.findUnique({
      where: { id },
    });

    if (!service) {
      return {
        error: "Service not found",
        status: 404,
        data: null,
      };
    }

    await db.service.delete({
      where: { id },
    });

    revalidatePath("/dashboard/services");
    return {
      error: null,
      status: 200,
      data: null,
    };
  } catch (error) {
    console.error("Error deleting service:", error);
    return {
      error: "Failed to delete service",
      status: 500,
      data: null,
    };
  }
}

export async function getCategories() {
  try {
    const categories = await db.category.findMany({
      orderBy: {
        title: "asc",
      },
    });

    return {
      error: null,
      status: 200,
      data: categories,
    };
  } catch (error) {
    console.error("Error fetching categories:", error);
    return {
      error: "Failed to fetch categories",
      status: 500,
      data: null,
    };
  }
}
