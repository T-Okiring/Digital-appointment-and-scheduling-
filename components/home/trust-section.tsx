import { Heart, Stethoscope, ThumbsUp, CheckCircle } from "lucide-react";

export default function TrustSection() {
  const benefits = [
    {
      icon: Heart,
      title: "Patient Services",
      description: "Providing the best health services wholeheartedly",
    },
    {
      icon: Stethoscope,
      title: "Best Facilities",
      description:
        "Qualified medical service support facilities for various health problems",
      featured: true,
    },
    {
      icon: ThumbsUp,
      title: "Patient Satisfaction",
      description: "We are committed to providing patient satisfaction",
    },
    {
      icon: CheckCircle,
      title: "Registering Gets Easier",
      description:
        "We serve registration through various media such as website, telephone and WhatsApp",
    },
  ];

  return (
    <section className="relative py-10 grid-bg overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-3xl font-bold text-slate-900 mb-3">
            Why Should You Trust Us?
          </h2>
          <p className="text-base font-semibold text-slate-700 mb-2">
            We provide a Complete Healthcare Solution For Everyone
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className={`p-8 rounded-2xl transition-all ${
                  benefit.featured
                    ? "bg-blue-500 text-white shadow-xl scale-105"
                    : "bg-white border border-slate-200 hover:shadow-lg text-slate-900"
                }`}
              >
                <div
                  className={`mb-4 inline-flex p-3 rounded-lg ${benefit.featured ? "bg-white/20" : "bg-blue-100"}`}
                >
                  <Icon
                    className={`w-6 h-6 ${benefit.featured ? "text-white" : "text-blue-500"}`}
                    strokeWidth={2}
                  />
                </div>
                <h3
                  className={`text-lg font-bold mb-2 ${benefit.featured ? "text-white" : "text-slate-900"}`}
                >
                  {benefit.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${benefit.featured ? "text-blue-100" : "text-slate-600"}`}
                >
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
