export default function ServiceFacilities({ service }: { service: any }) {
      const facilities = service.facilities || [
    "Digital X-Ray System",
    "Ultrasound Equipment",
    "Laboratory Services",
    "Emergency Care Unit"
  ];
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-blue-600 font-semibold text-sm mb-4">FACILITIES & EQUIPMENT</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-balance">State-of-the-Art Facilities</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {facilities.map((facility: string, index: number) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">{index + 1}</span>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">{facility}</h3>
                <p className="text-slate-600 text-sm">Advanced equipment and technology for optimal care</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Equipped for Excellence</h3>
          <p className="text-blue-100 mb-6">
            All our facilities meet international standards and are regularly maintained to ensure optimal performance
            and patient safety.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-200 rounded-full"></span>
              International standard compliance
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-200 rounded-full"></span>
              Regular maintenance and upgrades
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-200 rounded-full"></span>
              Trained staff on all equipment
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-200 rounded-full"></span>
              Emergency backup systems
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
