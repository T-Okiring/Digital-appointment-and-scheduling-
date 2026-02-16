"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { MoreVertical, Plus, Search, Eye, Edit2, Trash2 } from "lucide-react"
import ServiceFormModal from "./service-form-modal"
import ServiceDetailsModal from "./service-details-modal"
import DeleteServiceModal from "./delete-service-modal"
import { getServices } from "@/actions/services"

export default function ServicesDataTable() {
  const [services, setServices] = useState<any[]>([])
  const [filteredServices, setFilteredServices] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)

  // Modal states
  const [formModalOpen, setFormModalOpen] = useState(false)
  const [detailsModalOpen, setDetailsModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<any>(null)

  useEffect(() => {
    fetchServices()
  }, [])

  useEffect(() => {
    const filtered = services.filter(
      (service) =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.slug.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredServices(filtered)
  }, [searchTerm, services])

  const fetchServices = async () => {
    setLoading(true)
    try {
      const result = await getServices()
      if (result.data) {
        setServices(result.data)
      }
    } catch (error) {
      console.error("Error fetching services:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenForm = (service?: any) => {
    setSelectedService(service || null)
    setFormModalOpen(true)
  }

  const handleOpenDetails = (service: any) => {
    setSelectedService(service)
    setDetailsModalOpen(true)
  }

  const handleOpenDelete = (service: any) => {
    setSelectedService(service)
    setDeleteModalOpen(true)
  }

  return (
    <div className="space-y-3 flex-1 flex flex-col">
      {/* Header with Search and Create Button */}
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search services..."
            className="pl-8 h-9 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button
          onClick={() => handleOpenForm()}
          className="text-sm h-9 bg-blue-600 hover:bg-blue-700 w-full sm:w-auto gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </Button>
      </div>

      {/* Data Table */}
      <div className="flex-1 border rounded-lg overflow-hidden flex flex-col bg-card">
        <ScrollArea className="flex-1 h-full">
          <Table className="relative">
            <TableHeader className="sticky top-0 bg-muted/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-medium h-10">Image</TableHead>
                <TableHead className="text-xs font-medium h-10">Name</TableHead>
                <TableHead className="text-xs font-medium h-10">Category</TableHead>
                <TableHead className="text-xs font-medium h-10">Price</TableHead>
                <TableHead className="text-xs font-medium h-10">Duration</TableHead>
                <TableHead className="text-xs font-medium h-10">Status</TableHead>
                <TableHead className="text-xs font-medium h-10 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-sm">
                    Loading services...
                  </TableCell>
                </TableRow>
              ) : filteredServices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-sm">
                    No services found
                  </TableCell>
                </TableRow>
              ) : (
                filteredServices.map((service) => (
                  <TableRow key={service.id} className="hover:bg-muted/50 border-b last:border-0">
                    {/* Image */}
                    <TableCell className="py-2">
                      {service.imageUrl ? (
                        <Image
                          src={service.imageUrl || "/placeholder.svg"}
                          alt={service.name}
                          width={40}
                          height={40}
                          className="w-10 h-10 rounded object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded bg-muted flex items-center justify-center">
                          <span className="text-xs text-muted-foreground">N/A</span>
                        </div>
                      )}
                    </TableCell>

                    {/* Name */}
                    <TableCell className="text-sm font-medium truncate max-w-xs">{service.name}</TableCell>

                    {/* Category */}
                    <TableCell className="text-sm">{service.category?.title || "-"}</TableCell>

                    {/* Price */}
                    <TableCell className="text-sm">${service.price}</TableCell>

                    {/* Duration */}
                    <TableCell className="text-sm">{service.duration}m</TableCell>

                    {/* Status */}
                    <TableCell className="text-sm">
                      <Badge
                        variant={service.isActive ? "default" : "secondary"}
                        className={`text-xs ${service.isActive ? "bg-blue-600" : "bg-gray-300"}`}
                      >
                        {service.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right py-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem
                            onClick={() => handleOpenDetails(service)}
                            className="text-xs gap-2 cursor-pointer"
                          >
                            <Eye className="w-3 h-3" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleOpenForm(service)}
                            className="text-xs gap-2 cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleOpenDelete(service)}
                            className="text-xs gap-2 cursor-pointer text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </div>

      {/* Modals */}
      <ServiceFormModal
        open={formModalOpen}
        onOpenChange={setFormModalOpen}
        service={selectedService}
        onSuccess={fetchServices}
      />
      <ServiceDetailsModal open={detailsModalOpen} onOpenChange={setDetailsModalOpen} service={selectedService} />
      <DeleteServiceModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        service={selectedService}
        onSuccess={fetchServices}
      />
    </div>
  )
}
