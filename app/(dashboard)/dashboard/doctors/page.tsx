"use client"

import { useEffect, useState } from "react"
import { Plus, Search } from "lucide-react"
import toast from "react-hot-toast"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getDoctors } from "@/actions/doctors"
import DoctorsDataTable from "@/components/dashboard/doctors/doctors-data-table"
import DoctorFormModal from "@/components/dashboard/doctors/doctor-form-modal"
import DoctorDetailsModal from "@/components/dashboard/doctors/doctor-details-modal"
import DeleteDoctorModal from "@/components/dashboard/doctors/delete-doctor-modal"


export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<any[]>([])
  const [filteredDoctors, setFilteredDoctors] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null)

  // Load doctors on mount
  useEffect(() => {
    loadDoctors()
  }, [])

  // Filter doctors based on search
  useEffect(() => {
    const filtered = doctors.filter(
      (doctor) =>
        `${doctor.firstName} ${doctor.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.doctorProfile?.specialization.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredDoctors(filtered)
  }, [searchTerm, doctors])

  async function loadDoctors() {
    try {
      setIsLoading(true)
      const response = await getDoctors()

      if (response.error) {
        toast.error(response.error)
      } else {
        setDoctors(response.data || [])
      }
    } catch (error) {
      toast.error("Failed to load doctors")
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  // Modal Handlers
  const handleOpenCreateModal = () => {
    setSelectedDoctor(null)
    setIsCreateModalOpen(true)
  }

  const handleOpenDetailsModal = (doctor: any) => {
    setSelectedDoctor(doctor)
    setIsDetailsModalOpen(true)
  }

  const handleOpenDeleteModal = (doctor: any) => {
    setSelectedDoctor(doctor)
    setIsDeleteModalOpen(true)
  }

  const handleModalClose = () => {
    setIsCreateModalOpen(false)
    setIsDetailsModalOpen(false)
    setIsDeleteModalOpen(false)
    setSelectedDoctor(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-2xl font-bold text-gray-900">Doctors Management</h1>
            <p className="text-sm text-gray-600 mt-1">Create and manage hospital doctors</p>
          </div>
          <Button
            onClick={handleOpenCreateModal}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white gap-2 text-sm"
          >
            <Plus className="h-4 w-4" />
            Add Doctor
          </Button>
        </div>

        {/* Search Bar */}
        <Card className="border-blue-200">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, email, or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-blue-200 focus-visible:ring-blue-500 text-sm"
              />
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle className="text-base">Doctors List ({filteredDoctors.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <DoctorsDataTable
              data={filteredDoctors}
              isLoading={isLoading}
              onDelete={handleOpenDeleteModal}
              onView={handleOpenDetailsModal}
            />
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <DoctorFormModal isOpen={isCreateModalOpen} onClose={handleModalClose} onSuccess={loadDoctors} />

      <DoctorDetailsModal isOpen={isDetailsModalOpen} onClose={handleModalClose} doctorData={selectedDoctor} />

      <DeleteDoctorModal
        isOpen={isDeleteModalOpen}
        onClose={handleModalClose}
        onSuccess={loadDoctors}
        doctorData={selectedDoctor}
      />
    </div>
  )
}
