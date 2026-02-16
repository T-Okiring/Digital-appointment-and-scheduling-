export default function AboutSection() {
  const buttons = [
    { label: "Director's Welcome", variant: "primary" },
    { label: "Vision & mission", variant: "primary" },
    { label: "Doctors", variant: "primary" },
    { label: "Organizational Structure", variant: "secondary" },
    { label: "History", variant: "secondary" },
  ];

  return (
    <section className="relative py-12 grid-bg overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop"
              alt=" Zia Angelina Hospital"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div>
            <h2 className="text-3xl md:text-3xl font-bold text-slate-900 mb-6">
              About Zia Angelina Hospital
            </h2>

            <p className="text-slate-700 mb-4 leading-relaxed text-sm">
              Zia Angelina Hospital is a leading health service center that is
              commited to providing quality care to the community members in
              Namugongo Division.
            </p>

            <p className="text-slate-700 mb-8 leading-relaxed text-sm">
              With all adequate health facilities, we are dedicated to providing
              holistic and affordable health services for everyone.
            </p>

            {/* Buttons Grid */}
            <div className="grid grid-cols-2 gap-3">
              {buttons.map((button, index) => (
                <button
                  key={index}
                  className={`px-4 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                    button.variant === "primary"
                      ? "bg-blue-500 text-white hover:bg-blue-600"
                      : "bg-white text-blue-500 border border-blue-500 hover:bg-blue-50"
                  }`}
                >
                  {button.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
