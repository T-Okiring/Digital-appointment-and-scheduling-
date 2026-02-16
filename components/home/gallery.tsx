"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Waiting Room",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Kerapu Room",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Hyperbaric Chamber",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Surgery Room",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Recovery Ward",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop",
  },
]

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(1)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1))
  }

  // ⭐ Auto-scroll (every 3 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext()
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getVisibleItems = () => {
    const prev = currentIndex === 0 ? GALLERY_ITEMS.length - 1 : currentIndex - 1
    const next = currentIndex === GALLERY_ITEMS.length - 1 ? 0 : currentIndex + 1
    return { prev, current: currentIndex, next }
  }

  const visibleItems = getVisibleItems()

  return (
    <section className="relative py-7 grid-bg overflow-hidden">
      {/* ⭐ Wider Background Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 text-center">Gallery</h2>
          <p className="text-center text-slate-600 text-sm max-w-2xl mx-auto">
            The documented photos are related to the  Zia Angelina Hospital
          </p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center gap-4">
          {/* Left Thumbnail */}
          <button onClick={handlePrev} className="hidden md:block flex-shrink-0 group relative">
            <div className="w-24 h-28 rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all">
              <img
                src={GALLERY_ITEMS[visibleItems.prev].image}
                alt="Previous"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </button>

          {/* Center Main Image */}
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="relative w-80 h-80 md:w-[430px] md:h-[430px] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={GALLERY_ITEMS[visibleItems.current].image}
                alt={GALLERY_ITEMS[visibleItems.current].title}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mt-6">
              {GALLERY_ITEMS[visibleItems.current].title}
            </h3>
          </div>

          {/* Right Thumbnail */}
          <button onClick={handleNext} className="hidden md:block flex-shrink-0 group relative">
            <div className="w-24 h-28 rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all">
              <img
                src={GALLERY_ITEMS[visibleItems.next].image}
                alt="Next"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </button>

          {/* Mobile Buttons */}
          <button
            onClick={handlePrev}
            className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-blue-500/80 hover:bg-blue-600 p-2 rounded-full transition-all"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2} />
          </button>

          <button
            onClick={handleNext}
            className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-blue-500/80 hover:bg-blue-600 p-2 rounded-full transition-all"
          >
            <ChevronRight className="w-5 h-5 text-white" strokeWidth={2} />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mt-8">
          {GALLERY_ITEMS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-slate-900 w-8"
                  : "bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
