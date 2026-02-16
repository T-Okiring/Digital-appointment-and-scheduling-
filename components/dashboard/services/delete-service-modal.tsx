"use client"

import { useState } from "react"
import { toast } from "react-hot-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { deleteService } from "@/actions/services"
import { FaSpinner } from "react-icons/fa"


interface DeleteServiceModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  service: any
  onSuccess: () => void
}

export default function DeleteServiceModal({ open, onOpenChange, service, onSuccess }: DeleteServiceModalProps) {
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    setLoading(true)
    try {
      const result = await deleteService(service.id)

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success("Service deleted successfully")
        onOpenChange(false)
        onSuccess()
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to delete service")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-base">Delete Service</AlertDialogTitle>
          <AlertDialogDescription className="text-sm">
            Are you sure you want to delete <strong>{service?.name}</strong>? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex gap-2 justify-end pt-2">
          <AlertDialogCancel disabled={loading} className="text-sm h-9">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={loading}
            className="text-sm h-9 bg-red-600 hover:bg-red-700"
          >
            {loading ? (
              <>
                <FaSpinner className="w-3 h-3 mr-2" />
                Deleting...
              </>
            ) : (
              "Delete"
            )}
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
