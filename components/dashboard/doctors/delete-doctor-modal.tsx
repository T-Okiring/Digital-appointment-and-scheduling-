"use client"

import { useState } from "react"
import toast from "react-hot-toast"
import { Loader2, AlertTriangle } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { deleteDoctor } from "@/actions/doctors"


interface DeleteDoctorModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  doctorData: any
}

export default function DeleteDoctorModal({ isOpen, onClose, onSuccess, doctorData }: DeleteDoctorModalProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleDelete = async () => {
    if (!doctorData?.id) return

    setIsLoading(true)
    try {
      const response = await deleteDoctor(doctorData.id)

      if (response.error) {
        toast.error(response.error)
      } else {
        toast.success("Doctor deleted successfully!")
        onSuccess()
        onClose()
      }
    } catch (error) {
      toast.error("Failed to delete doctor")
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!doctorData) return null

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0" />
            <div>
              <AlertDialogTitle className="text-lg">Delete Doctor</AlertDialogTitle>
              <AlertDialogDescription className="text-sm">
                Are you sure you want to delete{" "}
                <span className="font-semibold">
                  {doctorData.firstName} {doctorData.lastName}
                </span>
                ? This action cannot be undone.
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>
        <div className="flex gap-3 justify-end">
          <AlertDialogCancel className="text-sm" disabled={isLoading}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white text-sm"
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            {isLoading ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
