"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { Loader2 } from "lucide-react"
import toast from "react-hot-toast"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import ImageInput from "@/components/FormInputs/ImageInput"
import { CategoryFormData, createCategory, updateCategory } from "@/actions/categories"

interface CategoryFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  categoryData?: any
  isEdit?: boolean
}

export default function CategoryFormModal({
  isOpen,
  onClose,
  onSuccess,
  categoryData,
  isEdit = false,
}: CategoryFormModalProps) {
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState(categoryData?.imageUrl || "")

  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    setValue,
  } = useForm<CategoryFormData>({
    defaultValues: {
      title: categoryData?.title || "",
      slug: categoryData?.slug || "",
      description: categoryData?.description || "",
    },
  })

  useEffect(() => {
    if (categoryData && isEdit) {
      setValue("title", categoryData.title)
      setValue("slug", categoryData.slug)
      setValue("description", categoryData.description || "")
      setImageUrl(categoryData.imageUrl || "")
    }
  }, [categoryData, isEdit, setValue])

  async function onSubmit(data: CategoryFormData) {
    try {
      setLoading(true)

      if (!data.title.trim()) {
        toast.error("Category title is required")
        setLoading(false)
        return
      }

      if (!data.slug.trim()) {
        toast.error("Category slug is required")
        setLoading(false)
        return
      }

      const formData: CategoryFormData = {
        ...data,
        imageUrl: imageUrl || undefined,
      }

      let response
      if (isEdit && categoryData?.id) {
        response = await updateCategory(categoryData.id, formData)
      } else {
        response = await createCategory(formData)
      }

      if (response.error) {
        toast.error(response.error)
      } else {
        toast.success(isEdit ? "Category updated successfully!" : "Category created successfully!")
        reset()
        setImageUrl("")
        onSuccess()
        onClose()
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle>{isEdit ? "Edit Category" : "Create New Category"}</DialogTitle>
        </DialogHeader>

        {/* Scrollable Form */}
        <div className="overflow-y-auto max-h-[70vh] px-6 py-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Image Upload */}
            <ImageInput
              title="Category Image"
              imageUrl={imageUrl || "/abstract-categories.png"}
              setImageUrl={setImageUrl}
              endpoint="categoryImageUploader"
            />

            {/* Category Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Category Title *</Label>
              <Input
                id="title"
                placeholder="Enter category title"
                {...register("title", {
                  required: "Title is required",
                })}
                className="border-blue-200"
              />
              {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
            </div>

            {/* Category Slug */}
            <div className="space-y-2">
              <Label htmlFor="slug">Category Slug *</Label>
              <Input
                id="slug"
                placeholder="e.g., cardiology"
                {...register("slug", {
                  required: "Slug is required",
                })}
                className="border-blue-200"
              />
              {errors.slug && <p className="text-sm text-red-500">{errors.slug.message}</p>}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter category description (optional)"
                rows={4}
                {...register("description")}
                className="border-blue-200"
              />
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isEdit ? "Update Category" : "Create Category"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
