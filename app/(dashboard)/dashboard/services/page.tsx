import ServicesDataTable from "@/components/dashboard/services/services-data-table"

export const metadata = {
  title: "Services Management",
  description: "Manage hospital services",
}

export default function ServicesPage() {
  return (
    <main className="flex-1 flex flex-col gap-4 p-4 md:p-6 bg-background h-screen">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Services</h1>
        <p className="text-sm text-muted-foreground">Manage and organize hospital services</p>
      </div>

      {/* Content */}
      <ServicesDataTable />
    </main>
  )
}
