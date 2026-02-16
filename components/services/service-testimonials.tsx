import { Star } from "lucide-react"

export default function ServiceTestimonials({ service }: { service: any }) {
  const testimonials = [
    {
      name: "Ahmed Hassan",
      role: "Patient",
      image: "https://i.pravatar.cc/150?img=4",
      rating: 5,
      content: "Excellent service and professional staff. Highly recommend this facility.",
    },
    {
      name: "Fatima Al-Noor",
      role: "Patient",
      image: "https://i.pravatar.cc/150?img=5",
      rating: 5,
      content: "The doctors were very knowledgeable and caring. Great experience overall.",
    },
    {
      name: "Mohammed Ali",
      role: "Patient",
      image: "https://i.pravatar.cc/150?img=6",
      rating: 4,
      content: "Clean facilities and efficient service. Would visit again.",
    },
  ]

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-blue-600 font-semibold text-sm mb-4">PATIENT FEEDBACK</p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-balance">What Our Patients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-blue-200 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-slate-700 mb-6 leading-relaxed">"{testimonial.content}"</p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-slate-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
