import { useState } from 'react';
import { MessageSquare, Wrench, Settings, PackageCheck } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Consult & Plan',
    description: 'Discutăm ideile tale și stabilim exact ce vrei pentru mașina ta.',
  },
  {
    icon: Wrench,
    number: '02',
    title: 'Execution / Custom Work',
    description: 'Realizăm lucrarea cu precizie, materiale premium și atenție la detalii.',
  },
  {
    icon: Settings,
    number: '03',
    title: 'Fine-Tuning / Testing',
    description: 'Verificăm și ajustăm totul pentru performanță și funcționalitate perfecte.',
  },
  {
    icon: PackageCheck,
    number: '04',
    title: 'Delivery & Guarantee',
    description: 'Primești mașina gata, perfect finisată, cu garanție completă.',
  },
];

export default function Process() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className="bg-black py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gray-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gray-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 text-glow-silver">
            Cum Lucrăm
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            Proces profesionist, de la primă consultație până la predare
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 mx-16">
            <div className="relative h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-800 to-transparent"></div>
              <div
                className="absolute inset-0 bg-gradient-to-r from-silver-light via-silver to-silver-light transition-all duration-1000 ease-out shadow-silver-glow"
                style={{
                  clipPath: hoveredStep !== null
                    ? `inset(0 ${100 - ((hoveredStep + 1) / steps.length) * 100}% 0 0)`
                    : 'inset(0 100% 0 0)'
                }}
              ></div>
            </div>
          </div>

          {steps.map((step, index) => {
            const isHovered = hoveredStep === index;
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                {/* Step card */}
                <div className={`relative h-full rounded-2xl p-6 sm:p-8 transition-all duration-500 ${
                  isHovered
                    ? 'bg-gradient-to-br from-charcoal via-charcoal-dark to-black border-2 border-silver shadow-2xl shadow-silver/30 scale-105'
                    : 'bg-gradient-to-br from-charcoal-mid to-charcoal-dark border-2 border-neutral-800 hover:border-neutral-700'
                }`}>
                  {/* Glow effect on hover */}
                  {isHovered && (
                    <div className="absolute inset-0 bg-gradient-to-br from-silver/5 to-transparent rounded-2xl animate-pulse"></div>
                  )}

                  {/* Step number badge */}
                  <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-silver-light to-silver rounded-full flex items-center justify-center border-2 border-silver shadow-silver-glow">
                    <span className="text-black font-bold text-sm">{step.number}</span>
                  </div>

                  <div className="relative">
                    {/* Icon container */}
                    <div className="mb-6">
                      <div className={`w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full flex items-center justify-center transition-all duration-500 ${
                        isHovered
                          ? 'bg-silver-glow shadow-silver-glow-lg scale-110'
                          : 'bg-charcoal-mid border-2 border-neutral-700'
                      }`}>
                        <Icon
                          className={`w-8 h-8 sm:w-10 sm:h-10 transition-all duration-500 ${
                            isHovered
                              ? 'text-black scale-110'
                              : 'text-neutral-400 group-hover:text-neutral-300'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 transition-all duration-300 ${
                      isHovered ? 'text-white' : 'text-gray-300 group-hover:text-white'
                    }`}>
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className={`text-sm sm:text-base leading-relaxed transition-all duration-300 ${
                      isHovered ? 'text-gray-200' : 'text-gray-400 group-hover:text-gray-300'
                    }`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom tagline */}
        <div className="mt-12 sm:mt-16 text-center">
          <p className="text-lg sm:text-xl text-gray-500 italic">
            Fiecare proiect este tratat ca o operă de artă.
          </p>
        </div>
      </div>

    </section>
  );
}
