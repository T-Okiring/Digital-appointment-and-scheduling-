import { CheckCircle2, Clock, Shield, Users } from "lucide-react";

export default function ServiceOverview({ service }: { service: any }) {
  const features = [
    {
      icon: Shield,
      label: "Expert Care",
      description: "Board-certified specialists",
    },
    { icon: Clock, label: "Quick Access", description: "Minimal wait times" },
    { icon: Users, label: "Team Approach", description: "Collaborative care" },
    {
      icon: CheckCircle2,
      label: "Best Results",
      description: "Proven outcomes",
    },
  ];

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="text-blue-600 font-semibold text-sm mb-4">
              ABOUT THIS SERVICE
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 text-balance">
              {service.title}
            </h2>
            <p className="text-slate-700 leading-relaxed mb-8">
              {service.fullDescription}
            </p>

            <div className="space-y-4">
              <div className="flex gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Professional Staff
                  </p>
                  <p className="text-slate-600 text-sm">
                    Experienced healthcare professionals
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Modern Equipment
                  </p>
                  <p className="text-slate-600 text-sm">
                    Latest medical technology and facilities
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">Patient Care</p>
                  <p className="text-slate-600 text-sm">
                    Comprehensive support and follow-up
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-slate-100"
                >
                  <Icon className="w-8 h-8 text-blue-500 mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-1">
                    {feature.label}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-2xl p-8 md:p-12 border border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-sm text-blue-600 font-semibold mb-2">
                PRICING
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {service.price}
              </p>
            </div>
            <div>
              <p className="text-sm text-blue-600 font-semibold mb-2">
                AVAILABILITY
              </p>
              <p className="text-lg font-semibold text-slate-900">
                Monday - Sunday
              </p>
              <p className="text-slate-600 text-sm">8:00 AM - 8:00 PM</p>
            </div>
            <div>
              <p className="text-sm text-blue-600 font-semibold mb-2">
                EMERGENCY
              </p>
              <p className="text-lg font-semibold text-slate-900">
                24/7 Available
              </p>
              <p className="text-slate-600 text-sm">+256779163222 HOSPITAL</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
