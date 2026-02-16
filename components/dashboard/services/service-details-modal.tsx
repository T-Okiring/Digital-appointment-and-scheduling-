"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import Image from "next/image"

interface ServiceDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  service: any
}

export default function ServiceDetailsModal({ open, onOpenChange, service }: ServiceDetailsModalProps) {
  if (!service) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-lg">{service.name}</DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-4 pb-6">
            {/* Image */}
            {service.imageUrl && (
              <div className="rounded-lg overflow-hidden">
                <Image
                  src={service.imageUrl || "/placeholder.svg"}
                  alt={service.name}
                  width={400}
                  height={250}
                  className="w-full h-40 object-cover"
                />
              </div>
            )}

            {/* Status Badge */}
            <div className="flex gap-2">
              <Badge variant={service.isActive ? "default" : "secondary"} className="text-xs bg-blue-600">
                {service.isActive ? "Active" : "Inactive"}
              </Badge>
            </div>

            {/* Price & Duration */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2 bg-muted rounded">
                <p className="text-xs text-muted-foreground">Price</p>
                <p className="text-sm font-medium">${service.price}</p>
              </div>
              <div className="p-2 bg-muted rounded">
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="text-sm font-medium">{service.duration} min</p>
              </div>
            </div>

            {/* Category */}
            {service.category && (
              <div className="p-2 bg-muted rounded">
                <p className="text-xs text-muted-foreground">Category</p>
                <p className="text-sm font-medium">{service.category.title}</p>
              </div>
            )}

            {/* Description */}
            {service.description && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Description</p>
                <p className="text-sm leading-relaxed">{service.description}</p>
              </div>
            )}

            {/* Slug */}
            <div className="p-2 bg-muted rounded">
              <p className="text-xs text-muted-foreground">Slug</p>
              <p className="text-xs font-mono text-muted-foreground">{service.slug}</p>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2 bg-muted rounded">
                <p className="text-xs text-muted-foreground">Created</p>
                <p className="text-xs">{new Date(service.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="p-2 bg-muted rounded">
                <p className="text-xs text-muted-foreground">Updated</p>
                <p className="text-xs">{new Date(service.updatedAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
