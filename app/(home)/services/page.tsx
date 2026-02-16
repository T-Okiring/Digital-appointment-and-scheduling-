"use client"

import { ArrowRight, Search } from "lucide-react"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { getServices } from "@/actions/services"
import Link from "next/link"
import { Input } from "@/components/ui/input"

interface Service {
  id: string
  name: string
  slug: string
  description: string
  imageUrl: string | null
  price: number
  duration: number
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [filteredServices, setFilteredServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const result = await getServices()
        if (result.error === null && result.status === 200) {
          setServices(result.data as any)
          setFilteredServices(result.data as any)
        }
      } catch (error) {
        console.error("Error fetching services:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchServices()
  }, [])

  useEffect(() => {
    const filtered = services.filter((service) =>
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setFilteredServices(filtered)
  }, [searchQuery, services])

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="relative py-20 grid-bg overflow-hidden bg-slate-900 text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Medical Services</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Comprehensive healthcare services designed to meet your specific needs with the latest medical technology.
          </p>
          
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input 
              type="text" 
              placeholder="Search services..." 
              className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus-visible:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-white shadow-sm border border-slate-100">
                <Skeleton className="h-48 w-full" />
                <div className="p-6 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>
            ))
          ) : filteredServices.length > 0 ? (
            filteredServices.map((service) => <ServiceCard key={service.id} service={service} />)
          ) : (
             <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-700">No services found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <Link 
      href={`/services/${service.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.imageUrl || "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop"}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
           <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{service.name}</h3>
        </div>
        
        <p className="text-slate-600 line-clamp-3 mb-4 text-sm flex-grow">
          {service.description || "Medical consultations and treatments provided by our expert specialists."}
        </p>
        
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div className="text-blue-600 font-semibold">
           ${service.price}
          </div>
          <div className="flex items-center gap-1 text-slate-500 text-sm font-medium group-hover:translate-x-1 transition-transform">
            Details <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  )
}
