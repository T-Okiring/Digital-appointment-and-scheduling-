import { Heart, Pill, Stethoscope, Microscope, Waves, Smile } from "lucide-react"

const CATEGORIES = [
  {
    id: 1,
    title: "Cardiology",
    description: "Heart and cardiovascular care",
    icon: Heart,
    color: "from-red-500/20 to-rose-500/20",
  },
  {
    id: 2,
    title: "Pharmacy",
    description: "Medications and prescriptions",
    icon: Pill,
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: 3,
    title: "General Medicine",
    description: "Primary health care",
    icon: Stethoscope,
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    id: 4,
    title: "Laboratory",
    description: "Diagnostic testing services",
    icon: Microscope,
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: 5,
    title: "Therapy",
    description: "Physical and occupational therapy",
    icon: Waves,
    color: "from-orange-500/20 to-yellow-500/20",
  },
  {
    id: 6,
    title: "Dentistry",
    description: "Dental care and treatment",
    icon: Smile,
    color: "from-indigo-500/20 to-blue-500/20",
  },
]

export default function Categories() {
  return (
    <section className="relative py-16 grid-bg overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-orange-400/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">Browse by Category</h2>
          <p className="text-center text-slate-600 max-w-2xl mx-auto text-base">
            Explore our medical services organized by specialty
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.id}
                className={`group relative px-7 py-4 rounded-2xl border border-slate-200 hover:border-slate-300 transition-all cursor-pointer hover:shadow-lg bg-gradient-to-br ${category.color}`}
              >
                <div className="absolute inset-0 bg-white/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-white/60 backdrop-blur-md flex items-center justify-center mb-4 border border-white/20 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-slate-900" strokeWidth={1.5} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">{category.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{category.description}</p>

                  <div className="mt-4 flex items-center gap-2 text-slate-900 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more →
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
