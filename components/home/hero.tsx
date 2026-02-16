import { Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=2091&auto=format&fit=crop"
          alt="Medical team"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b4c7e] via-[#2b4c7e]/80 to-transparent opacity-95"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#2b4c7e] via-transparent to-transparent opacity-60"></div>
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 flex flex-col h-full justify-center">
        {/* Floating Stats Card */}
        <div className="absolute top-32 right-6 md:right-20 lg:right-40 bg-white/10 backdrop-blur-md p-4 pr-6 rounded-full flex items-center gap-3 shadow-lg md:flex border border-white/20 animate-bounce">
          <div className="flex -space-x-3">
            <img
              className="w-10 h-10 rounded-full border-2 border-white/50 object-cover"
              src="https://i.pravatar.cc/100?img=11"
              alt="User"
            />
            <img
              className="w-10 h-10 rounded-full border-2 border-white/50 object-cover"
              src="https://i.pravatar.cc/100?img=32"
              alt="User"
            />
            <img
              className="w-10 h-10 rounded-full border-2 border-white/50 object-cover"
              src="https://i.pravatar.cc/100?img=12"
              alt="User"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-white font-bold text-sm">150K +</span>
              <div className="bg-blue-500 rounded-full p-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
            <span className="text-blue-100 text-xs font-medium">
              Patient Recovery
            </span>
          </div>
        </div>
        <div className="absolute top-59 right-6 md:right-20 lg:right-40 bg-white/10 backdrop-blur-md p-4 pr-6 rounded-full flex items-center gap-3 shadow-lg md:flex border border-white/20 animate-bounce -rotate-6">
          <div className="flex -space-x-3">
            <img
              className="w-10 h-10 rounded-full border-2 border-white/50 object-cover"
              src="https://i.pravatar.cc/100?img=11"
              alt="User"
            />
            <img
              className="w-10 h-10 rounded-full border-2 border-white/50 object-cover"
              src="https://i.pravatar.cc/100?img=32"
              alt="User"
            />
            <img
              className="w-10 h-10 rounded-full border-2 border-white/50 object-cover"
              src="https://i.pravatar.cc/100?img=12"
              alt="User"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-white font-bold text-sm">150K +</span>
              <div className="bg-blue-500 rounded-full p-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
            <span className="text-blue-100 text-xs font-medium">
              Patient Recovery
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-2xl mt-10 lg:mt-0">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-12">
            Compassionate <br />
            care, exceptional <br />
            results.
          </h1>

          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center mb-2">
            <div className="flex flex-col gap-2 border-l border-white/30 pl-4">
              <span className="text-blue-200 font-medium text-sm tracking-wide uppercase">
                Pro Health
              </span>
            </div>
            <p className="text-blue-100/80 text-sm md:text-sm max-w-md leading-relaxed">
              Our team of experienced doctors and healthcare professionals are
              committed to providing quality care and personalized attention to
              our patients.
            </p>
          </div>

          <button className="flex items-center gap-3 text-white font-medium hover:opacity-80 transition-opacity group">
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform bg-white/5">
              <Play className="w-5 h-5 fill-white" strokeWidth={0} />
            </div>
            <span>See how we work</span>
          </button>
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 lg:mt-12 w-full">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border border-white/20">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-1">20+</h3>
              <p className="text-blue-200 text-xs tracking-wide">
                Years of experience
              </p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-1">95%</h3>
              <p className="text-blue-200 text-xs tracking-wide">
                Patient satisfaction
              </p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-1">5,000+</h3>
              <p className="text-blue-200 text-xs tracking-wide">
                Patients served annually
              </p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-1">10+</h3>
              <p className="text-blue-200 text-xs tracking-wide">
                Healthcare providers
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
