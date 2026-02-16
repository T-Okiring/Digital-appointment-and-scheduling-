"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ServiceHero({ service }: { service: any }) {
    // console.log(service," ServiceHero props")
  return (
    <section className="relative w-full h-80 md:h-96 overflow-hidden">
      <img
        src={service.imageUrl || "/placeholder.svg"}
        alt={service.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-900/60 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>

      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-12 mt-20">
       

        <div>
          <p className="text-blue-100 text-sm font-semibold mb-2">Premium Healthcare Service</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">{service.name}</h1>
          <p className="text-blue-100 text-lg max-w-2xl">{service.description || `${service.name} Is a perfect service offered at Zia Angelina Hospital`}</p>
        </div>
      </div>
    </section>
  )
}
