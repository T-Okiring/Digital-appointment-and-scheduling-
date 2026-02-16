"use client"
import { MoreHorizontal, Loader2 } from "lucide-react"
import Image from "next/image"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface CategoriesDataTableProps {
  data: any[]
  isLoading?: boolean
  onEdit: (category: any) => void
  onDelete: (category: any) => void
  onView: (category: any) => void
}

export default function CategoriesDataTable({
  data,
  isLoading = false,
  onEdit,
  onDelete,
  onView,
}: CategoriesDataTableProps) {
  const formatDate = (date: any) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">No categories found. Create your first category!</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-blue-200 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-blue-50">
            <TableRow>
              <TableHead className="text-blue-900 font-semibold">Image</TableHead>
              <TableHead className="text-blue-900 font-semibold">Title</TableHead>
              <TableHead className="text-blue-900 font-semibold">Slug</TableHead>
              <TableHead className="text-blue-900 font-semibold">Services</TableHead>
              <TableHead className="text-blue-900 font-semibold">Created Date</TableHead>
              <TableHead className="text-blue-900 font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((category) => (
              <TableRow key={category.id} className="hover:bg-blue-50 transition">
                {/* Image */}
                <TableCell>
                  <div className="h-12 w-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    {category.imageUrl ? (
                      <Image
                        src={category.imageUrl || "/placeholder.svg"}
                        alt={category.title}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-xs text-blue-600 font-semibold">
                        {category.title.charAt(0)}
                      </div>
                    )}
                  </div>
                </TableCell>

                {/* Title */}
                <TableCell>
                  <div className="font-medium text-gray-900">{category.title}</div>
                </TableCell>

                {/* Slug */}
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {category.slug}
                  </Badge>
                </TableCell>

                {/* Services Count */}
                <TableCell>
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    {category.services?.length || 0}
                  </Badge>
                </TableCell>

                {/* Created Date */}
                <TableCell className="text-sm text-gray-600">{formatDate(category.createdAt)}</TableCell>

                {/* Actions */}
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem onClick={() => onView(category)} className="cursor-pointer">
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(category)} className="cursor-pointer">
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onDelete(category)} className="cursor-pointer text-red-600">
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
    </div>
  )
}
