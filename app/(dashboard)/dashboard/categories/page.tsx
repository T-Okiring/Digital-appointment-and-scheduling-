"use client"

import { useEffect, useState } from "react"
import { Plus, Search } from "lucide-react"
import toast from "react-hot-toast"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getCategories } from "@/actions/categories"
import CategoriesDataTable from "@/components/dashboard/categories/categories-data-table"
import CategoryFormModal from "@/components/dashboard/categories/category-form-modal"
import CategoryDetailsModal from "@/components/dashboard/categories/category-details-modal"
import DeleteCategoryModal from "@/components/dashboard/categories/delete-category-modal"



export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([])
  const [filteredCategories, setFilteredCategories] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<any>(null)

  // Load categories on mount
  useEffect(() => {
    loadCategories()
  }, [])

  // Filter categories based on search
  useEffect(() => {
    const filtered = categories.filter(
      (category) =>
        category.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.slug.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredCategories(filtered)
  }, [searchTerm, categories])

  async function loadCategories() {
    try {
      setIsLoading(true)
      const response = await getCategories()

      if (response.error) {
        toast.error(response.error)
      } else {
        setCategories(response.data || [])
      }
    } catch (error) {
      toast.error("Failed to load categories")
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  // Modal Handlers
  const handleOpenCreateModal = () => {
    setSelectedCategory(null)
    setIsCreateModalOpen(true)
  }

  const handleOpenEditModal = (category: any) => {
    setSelectedCategory(category)
    setIsEditModalOpen(true)
  }

  const handleOpenDetailsModal = (category: any) => {
    setSelectedCategory(category)
    setIsDetailsModalOpen(true)
  }

  const handleOpenDeleteModal = (category: any) => {
    setSelectedCategory(category)
    setIsDeleteModalOpen(true)
  }

  const handleModalClose = () => {
    setIsCreateModalOpen(false)
    setIsEditModalOpen(false)
    setIsDetailsModalOpen(false)
    setIsDeleteModalOpen(false)
    setSelectedCategory(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">Medical Categories</h1>
            <p className="text-gray-600 mt-1">Manage your service categories</p>
          </div>
          <Button
            onClick={handleOpenCreateModal}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white gap-2"
          >
            <Plus className="h-4 w-4" />
            Create Category
          </Button>
        </div>

        {/* Search Bar */}
        <Card className="border-blue-200">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by title or slug..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-blue-200 focus-visible:ring-blue-500"
              />
            </div>
          </CardContent>
        </Card>

       
        {/* Data Table */}
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle>Categories List</CardTitle>
          </CardHeader>
          <CardContent>
            <CategoriesDataTable
              data={filteredCategories}
              isLoading={isLoading}
              onEdit={handleOpenEditModal}
              onDelete={handleOpenDeleteModal}
              onView={handleOpenDetailsModal}
            />
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <CategoryFormModal
        isOpen={isCreateModalOpen}
        onClose={handleModalClose}
        onSuccess={loadCategories}
        isEdit={false}
      />

      <CategoryFormModal
        isOpen={isEditModalOpen}
        onClose={handleModalClose}
        onSuccess={loadCategories}
        categoryData={selectedCategory}
        isEdit={true}
      />

      <CategoryDetailsModal isOpen={isDetailsModalOpen} onClose={handleModalClose} categoryData={selectedCategory} />

      <DeleteCategoryModal
        isOpen={isDeleteModalOpen}
        onClose={handleModalClose}
        onSuccess={loadCategories}
        categoryData={selectedCategory}
      />
    </div>
  )
}
