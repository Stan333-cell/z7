import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="acasa"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark via-black/80 to-charcoal-dark z-10" />

      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-30" />
      <div className="absolute inset-0 bg-black/40 mix-blend-multiply z-10" />

      <div className="absolute inset-0 z-10 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neutral-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neutral-400/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight text-glow-silver-lg">
          Transformă-ți mașina în artă.
        </h1>

        <p className="text-xl md:text-2xl text-neutral-300 mb-12 max-w-3xl mx-auto">
          ZOBY CUSTOMS — Service de retrofit și personalizare auto în București–Otopeni.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('servicii')}
            className="group relative px-8 py-4 bg-silver-glow hover:shadow-silver-glow-lg text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center space-x-2"
          >
            <span>Obține Estimare</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <button
            onClick={() => scrollToSection('galerie')}
            className="group relative px-8 py-4 bg-transparent border-2 border-silver hover:border-silver-light hover:shadow-silver-glow text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center space-x-2"
          >
            <span>Proiectele Noastre</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
