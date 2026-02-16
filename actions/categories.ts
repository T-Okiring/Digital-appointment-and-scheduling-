"use server";

import { db } from "@/prisma/db";

export interface CategoryFormData {
  title: string;
  slug: string;
  imageUrl?: string;
  description?: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

// Create Category
export async function createCategory(
  data: CategoryFormData
): Promise<ApiResponse<any>> {
  try {
    // Check if slug already exists
    const existingCategory = await db.category.findUnique({
      where: { slug: data.slug },
    });

    if (existingCategory) {
      return {
        error: "Category slug already exists",
        status: 409,
        data: null,
      };
    }

    const newCategory = await db.category.create({
      data: {
        title: data.title,
        slug: data.slug,
        imageUrl: data.imageUrl,
        description: data.description,
      },
    });

    return {
      data: newCategory,
      error: null,
      status: 201,
    };
  } catch (error) {
    console.error("Create category error:", error);
    return {
      data: null,
      error: "Failed to create category",
      status: 500,
    };
  }
}

// Get All Categories
export async function getCategories(): Promise<ApiResponse<any[]>> {
  try {
    const categories = await db.category.findMany({
      include: {
        services: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Convert Decimal fields to numbers for client components
    const serializedCategories = categories.map((category) => ({
      ...category,
      services: category.services.map((service) => ({
        ...service,
        price: service.price.toNumber(),
      })),
    }));

    return {
      data: serializedCategories,
      error: null,
      status: 200,
    };
  } catch (error) {
    console.error("Fetch categories error:", error);
    return {
      data: null,
      error: "Failed to fetch categories",
      status: 500,
    };
  }
}

// Get Category by ID
export async function getCategoryById(id: string): Promise<ApiResponse<any>> {
  try {
    const category = await db.category.findUnique({
      where: { id },
      include: {
        services: true,
      },
    });

    if (!category) {
      return {
        data: null,
        error: "Category not found",
        status: 404,
      };
    }

    // Convert Decimal fields to numbers for client components
    const serializedCategory = {
      ...category,
      services: category.services.map((service) => ({
        ...service,
        price: service.price.toNumber(),
      })),
    };

    return {
      data: serializedCategory,
      error: null,
      status: 200,
    };
  } catch (error) {
    console.error("Fetch category error:", error);
    return {
      data: null,
      error: "Failed to fetch category",
      status: 500,
    };
  }
}

// Update Category
export async function updateCategory(
  id: string,
  data: CategoryFormData
): Promise<ApiResponse<any>> {
  try {
    // Check if category exists
    const existingCategory = await db.category.findUnique({
      where: { id },
    });

    if (!existingCategory) {
      return {
        data: null,
        error: "Category not found",
        status: 404,
      };
    }

    // Check if new slug already exists (and it's not the same category)
    if (data.slug !== existingCategory.slug) {
      const slugExists = await db.category.findUnique({
        where: { slug: data.slug },
      });

      if (slugExists) {
        return {
          error: "Category slug already exists",
          status: 409,
          data: null,
        };
      }
    }

    const updatedCategory = await db.category.update({
      where: { id },
      data: {
        title: data.title,
        slug: data.slug,
        imageUrl: data.imageUrl,
        description: data.description,
      },
    });

    return {
      data: updatedCategory,
      error: null,
      status: 200,
    };
  } catch (error) {
    console.error("Update category error:", error);
    return {
      data: null,
      error: "Failed to update category",
      status: 500,
    };
  }
}

// Delete Category
export async function deleteCategory(id: string): Promise<ApiResponse<null>> {
  try {
    // Check if category exists
    const existingCategory = await db.category.findUnique({
      where: { id },
    });

    if (!existingCategory) {
      return {
        data: null,
        error: "Category not found",
        status: 404,
      };
    }

    // Check if category has services
    const servicesCount = await db.service.count({
      where: { categoryId: id },
    });

    if (servicesCount > 0) {
      return {
        data: null,
        error: `Cannot delete category with ${servicesCount} associated service(s)`,
        status: 400,
      };
    }

    await db.category.delete({
      where: { id },
    });

    return {
      data: null,
      error: null,
      status: 200,
    };
  } catch (error) {
    console.error("Delete category error:", error);
    return {
      data: null,
      error: "Failed to delete category",
      status: 500,
    };
  }
}
