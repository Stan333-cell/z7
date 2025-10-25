import { ArrowRight, Phone, Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Large visible side orb */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-16 sm:-right-32 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-l from-gray-400/15 via-gray-500/8 to-transparent rounded-full blur-2xl animate-pulse"></div>

        {/* Large animated orbs */}
        <div className="absolute top-5 left-5 sm:top-10 sm:left-10 w-16 h-16 sm:w-32 sm:h-32 bg-gray-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/4 right-10 sm:right-20 w-24 h-24 sm:w-48 sm:h-48 bg-gray-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-10 left-1/4 sm:bottom-20 w-32 h-32 sm:w-64 sm:h-64 bg-gray-400/8 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute bottom-5 right-5 sm:bottom-10 sm:right-10 w-20 h-20 sm:w-40 sm:h-40 bg-gray-300/6 rounded-full blur-2xl animate-pulse delay-700"></div>

        {/* Medium orbs */}
        <div className="absolute top-1/3 left-1/2 w-12 h-12 sm:w-24 sm:h-24 bg-gray-400/5 rounded-full blur-xl animate-pulse delay-300"></div>
        <div className="absolute bottom-1/3 right-1/3 w-14 h-14 sm:w-28 sm:h-28 bg-gray-400/7 rounded-full blur-xl animate-pulse delay-1200"></div>
        <div className="absolute top-2/3 left-1/3 w-10 h-10 sm:w-20 sm:h-20 bg-gray-300/4 rounded-full blur-lg animate-pulse delay-800"></div>

        {/* Small floating orbs */}
        <div className="hidden sm:block absolute top-16 right-1/4 w-3 h-3 bg-gray-400/40 rounded-full animate-pulse delay-200"></div>
        <div className="hidden sm:block absolute top-1/2 left-16 w-2 h-2 bg-gray-300/50 rounded-full animate-pulse delay-600"></div>
        <div className="hidden sm:block absolute bottom-1/4 left-1/2 w-4 h-4 bg-gray-500/30 rounded-full animate-pulse delay-900"></div>
        <div className="hidden sm:block absolute bottom-16 right-16 w-2 h-2 bg-gray-400/40 rounded-full animate-pulse delay-400"></div>
        <div className="hidden sm:block absolute top-1/3 right-1/2 w-3 h-3 bg-gray-400/35 rounded-full animate-pulse delay-1100"></div>

        {/* Tiny scattered dots */}
        <div className="hidden sm:block absolute top-24 left-1/3 w-1 h-1 bg-gray-400/60 rounded-full animate-pulse delay-100"></div>
        <div className="hidden sm:block absolute top-3/4 right-1/4 w-1 h-1 bg-gray-300/50 rounded-full animate-pulse delay-1300"></div>
        <div className="hidden sm:block absolute bottom-32 left-2/3 w-1 h-1 bg-gray-300/70 rounded-full animate-pulse delay-500"></div>
        <div className="hidden sm:block absolute top-40 right-1/3 w-1 h-1 bg-gray-500/50 rounded-full animate-pulse delay-800"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Transformă-ți visul
              <span className="block bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300 bg-clip-text text-transparent text-glow-silver-lg">în realitate</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2">
              Alătură-te clienților mulțumiți care aleg serviciile noastre premium de construcție și amenajare.
            </p>
            <p className="text-gray-400 max-w-xl mx-auto mb-8 sm:mb-12 text-sm sm:text-base px-2">
              Contactează-ne acum și descoperă cum putem aduce excelența în proiectul tău.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16 px-4">
            <button className="group bg-silver-glow hover:shadow-silver-glow-lg text-black px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-lg font-bold text-base sm:text-lg lg:text-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-center">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Scrie-ne acum</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border-2 border-silver text-silver hover:border-silver-light hover:shadow-silver-glow px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-lg font-bold text-base sm:text-lg lg:text-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-center">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Sună acum</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
