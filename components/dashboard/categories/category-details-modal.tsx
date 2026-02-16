"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface CategoryDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  categoryData?: any
}

export default function CategoryDetailsModal({ isOpen, onClose, categoryData }: CategoryDetailsModalProps) {
  if (!categoryData) return null

  const formatDate = (date: any) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle>Category Details</DialogTitle>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[75vh] px-6 py-4 space-y-6">
          {/* Image */}
          {categoryData.imageUrl && (
            <div className="rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={categoryData.imageUrl || "/placeholder.svg"}
                alt={categoryData.title}
                width={400}
                height={300}
                className="w-full h-64 object-cover"
              />
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Category Title</p>
              <p className="text-lg font-semibold text-gray-900">{categoryData.title}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Slug</p>
              <Badge variant="outline" className="w-fit">
                {categoryData.slug}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Services Count</p>
              <p className="text-lg font-semibold text-blue-600">{categoryData.services?.length || 0} service(s)</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Created Date</p>
              <p className="text-lg font-semibold text-gray-900">{formatDate(categoryData.createdAt)}</p>
            </div>
          </div>

          {/* Description */}
          {categoryData.description && (
            <div>
              <p className="text-sm text-gray-500 mb-2">Description</p>
              <p className="text-gray-700 leading-relaxed">{categoryData.description}</p>
            </div>
          )}

          {/* Services List */}
          {categoryData.services && categoryData.services.length > 0 && (
            <div>
              <p className="text-sm text-gray-500 mb-3">Associated Services</p>
              <div className="space-y-2">
                {categoryData.services.map((service: any) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                  >
                    <span className="font-medium text-gray-900">{service.name}</span>
                    <Badge className="bg-blue-600">${service.price}</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Button onClick={onClose} className="w-full bg-blue-600 hover:bg-blue-700">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
