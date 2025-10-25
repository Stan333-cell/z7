import { Wrench, Volume2, Sparkles, ArrowRight, Check } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Diagnoză Auto',
    description: 'Verificare completă a sistemelor electronice și mecanice. Identificare rapidă, soluții precise.',
    image: 'https://images.pexels.com/photos/4489743/pexels-photo-4489743.jpeg?auto=compress&cs=tinysrgb&w=800',
    details: [
      'Scanare completă OBD2 și diagnosticare erori',
      'Verificare componente mecanice și electrice',
      'Rapoarte detaliate cu recomandări'
    ]
  },
  {
    icon: Volume2,
    title: 'Sisteme Audio',
    description: 'Instalare și calibrare de sisteme audio high-end, sunet curat și echilibrat, adaptat mașinii tale.',
    image: 'https://images.pexels.com/photos/374103/pexels-photo-374103.jpeg?auto=compress&cs=tinysrgb&w=800',
    details: [
      'Instalare amplificatoare, subwoofer-uri și difuzoare premium',
      'Calibrare DSP pentru acustică perfectă',
      'Izolare fonică și cablaj profesional'
    ]
  },
  {
    icon: Sparkles,
    title: 'Lumini Ambientale & Plafon Înstelat',
    description: 'Transformă interiorul mașinii într-o experiență unică cu lumini ambientale RGB și plafon înstelat personalizat.',
    image: 'https://images.pexels.com/photos/3311574/pexels-photo-3311574.jpeg?auto=compress&cs=tinysrgb&w=800',
    details: [
      'LED RGB controlabile prin aplicație',
      'Plafon înstelat cu fibră optică',
      'Sincronizare cu muzică și efecte personalizate'
    ]
  },
];

export default function Services() {
  return (
    <section id="servicii" className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 text-glow-silver">
            Experiențe la care excelăm
          </h2>
          <div className="w-24 h-1 silver-divider mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-neutral-900 border border-neutral-800 hover:border-silver-dark hover:shadow-silver-glow rounded-lg overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    <h4 className="text-white text-xl font-bold mb-4 text-center">Ce include:</h4>
                    <ul className="space-y-3">
                      {service.details.map((detail, index) => (
                        <li
                          key={index}
                          className="flex items-start space-x-3 text-neutral-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{ transitionDelay: `${150 + index * 100}ms` }}
                        >
                          <Check className="w-5 h-5 text-silver-light flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-silver/20 backdrop-blur-sm border border-silver/50 rounded-full p-3">
                    <service.icon className="text-silver-light w-6 h-6" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:translate-y-full group-hover:opacity-0 transition-all duration-500">
                  <service.icon className="text-neutral-400 w-12 h-12 mb-3" />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative py-16 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight text-glow-silver">
              Fiecare mașină este unică.
            </h3>
            <p className="text-xl md:text-2xl text-neutral-400 mb-10">
              Noi o transformăm într-o experiență care te reprezintă.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 text-white hover:text-neutral-300 transition-colors duration-300 group/link text-lg"
            >
              <span className="font-medium border-b border-white/30 group-hover:border-white/60 transition-colors duration-300">Contactează-ne</span>
              <ArrowRight className="w-5 h-5 group-hover/link:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
