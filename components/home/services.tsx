// "use client"

// import { ArrowRight } from "lucide-react"
// import { useState } from "react"

// const SERVICES = [
//   {
//     id: 1,
//     title: "Emergency Department",
//     image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 2,
//     title: "Hyperbaric Oxygen Therapy",
//     image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 3,
//     title: "Internal Medicine Specialist Polyclinic",
//     image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 4,
//     title: "Pediatric Specialist Polyclinic",
//     image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 5,
//     title: "Obstetrics & Gynecology Polyclinic",
//     image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 6,
//     title: "DM Wound Care Polyclinic",
//     image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 7,
//     title: "General Polyclinic",
//     image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 8,
//     title: "Dental Polyclinic",
//     image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 9,
//     title: "Inpatient",
//     image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 10,
//     title: "Delivery Room",
//     image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 11,
//     title: "Pharmacy",
//     image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=1000&auto=format&fit=crop",
//   },
//   {
//     id: 12,
//     title: "Laboratory",
//     image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1000&auto=format&fit=crop",
//   },
// ]

// export default function Services() {
//   return (
//     <section className="relative py-10 grid-bg overflow-hidden">
//       <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl -z-10"></div>
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl -z-10"></div>

//       <div className="max-w-7xl mx-auto px-6 relative z-10">
//         {/* Header */}
//         <div className="mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 text-center">Our Services</h2>
//           <p className="text-center text-slate-600 max-w-2xl mx-auto text-base">
//             Seribu Islands Hospital can handle various health problems with the support of the best and most trusted
//             medical services
//           </p>
//         </div>

//         {/* Services Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {SERVICES.map((service) => (
//             <ServiceCard key={service.id} service={service} />
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// function ServiceCard({ service }: { service: (typeof SERVICES)[0] }) {
//   const [isHovered, setIsHovered] = useState(false)

//   return (
//     <div
//       className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <img
//         src={service.image || "/placeholder.svg"}
//         alt={service.title}
//         className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>

//       <div className="absolute bottom-0 left-0 w-full p-6">
//         <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
//         <div
//           className={`flex items-center gap-2 text-white text-xs font-medium transition-all duration-300 $`}
//         >
//           Learn More <ArrowRight className="w-4 h-4" strokeWidth={2} />
//         </div>
//       </div>
//     </div>
//   )
// }
"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { getServices } from "@/actions/services";
import Link from "next/link";

interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string | null;
  price: string;
  duration: number;
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const result = await getServices();
        if (result.error === null && result.status === 200) {
          setServices(result.data as any);
        }
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section className="relative py-10 grid-bg overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 text-center">
            Our Services
          </h2>
          <p className="text-center text-slate-600 max-w-2xl mx-auto text-base">
            Zia Angelina Hospital can handle various health problems with the
            support of the best and most trusted medical services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden">
                <Skeleton className="h-48 w-full" />
              </div>
            ))
          ) : services.length > 0 ? (
            services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-slate-600">No services available</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const router = useRouter();

  // const handleNavigate = () => {
  //   router.push(`/services/${service.id}`)
  // }

  return (
    <Link
      href={`/services/${service.id}`}
      className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
      // onClick={handleNavigate}
    >
      <img
        src={
          service.imageUrl ||
          "/placeholder.svg?height=200&width=600&query=medical service"
        }
        alt={service.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>

      <div className="absolute bottom-0 left-0 w-full p-6">
        <h3 className="text-lg font-semibold text-white mb-2">
          {service.name}
        </h3>
        <div
          className={`flex items-center gap-2 text-white text-xs font-medium transition-all duration-300`}
        >
          Learn More <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </div>
      </div>
    </Link>
  );
}
