"use client"

import { Eye, Trash2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface DoctorsDataTableProps {
  data: any[]
  isLoading: boolean
  onView: (doctor: any) => void
  onDelete: (doctor: any) => void
}

export default function DoctorsDataTable({ data, isLoading, onView, onDelete }: DoctorsDataTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 text-sm">No doctors found. Create one to get started.</p>
      </div>
    )
  }

  return (
    <ScrollArea className="w-full rounded-lg border border-blue-200">
      <div className="w-full min-w-max">
        <Table>
          <TableHeader>
            <TableRow className="bg-blue-50">
              <TableHead className="text-xs font-semibold text-gray-700">Name</TableHead>
              <TableHead className="text-xs font-semibold text-gray-700">Email</TableHead>
              <TableHead className="text-xs font-semibold text-gray-700">Specialization</TableHead>
              <TableHead className="text-xs font-semibold text-gray-700">Experience</TableHead>
              <TableHead className="text-xs font-semibold text-gray-700">Status</TableHead>
              <TableHead className="text-xs font-semibold text-gray-700 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((doctor) => (
              <TableRow key={doctor.id} className="hover:bg-blue-50 transition-colors">
                <TableCell className="text-sm font-medium text-gray-900">
                  {doctor.firstName} {doctor.lastName}
                </TableCell>
                <TableCell className="text-sm text-gray-600">{doctor.email}</TableCell>
                <TableCell className="text-sm text-gray-600">{doctor.doctorProfile?.specialization || "N/A"}</TableCell>
                <TableCell className="text-sm text-gray-600">
                  {doctor.doctorProfile?.experience ? `${doctor.doctorProfile.experience} yrs` : "N/A"}
                </TableCell>
                <TableCell>
                  <Badge
                    className={
                      doctor.status ? "bg-green-100 text-green-800 text-xs" : "bg-red-100 text-red-800 text-xs"
                    }
                    variant="outline"
                  >
                    {doctor.status ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem onClick={() => onView(doctor)} className="text-xs gap-2 cursor-pointer">
                        <Eye className="h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(doctor)}
                        className="text-xs gap-2 cursor-pointer text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </ScrollArea>
  )
}
