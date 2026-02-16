"use client"

import { useState } from "react"
import { Loader2, AlertTriangle } from "lucide-react"
import toast from "react-hot-toast"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { deleteCategory } from "@/actions/categories"

interface DeleteCategoryModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  categoryData?: any
}

export default function DeleteCategoryModal({ isOpen, onClose, onSuccess, categoryData }: DeleteCategoryModalProps) {
  const [loading, setLoading] = useState(false)

  async function handleDelete() {
    try {
      setLoading(true)

      if (!categoryData?.id) {
        toast.error("Category ID is missing")
        return
      }

      const response = await deleteCategory(categoryData.id)

      if (response.error) {
        toast.error(response.error)
      } else {
        toast.success("Category deleted successfully!")
        onSuccess()
        onClose()
      }
    } catch (error) {
      toast.error("Failed to delete category")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-red-600" />
            <AlertDialogTitle>Delete Category</AlertDialogTitle>
          </div>
          <AlertDialogDescription className="mt-4">
            Are you sure you want to delete the category{" "}
            <span className="font-semibold text-gray-900">"{categoryData?.title}"</span>? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="flex justify-end gap-3 mt-6">
          <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault()
              handleDelete()
            }}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700"
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Delete
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
