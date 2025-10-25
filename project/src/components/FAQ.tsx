import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

const faqs = [
  {
    question: 'Cât durează o lucrare de instalare audio sau plafon înstelat?',
    answer: 'Durata depinde de complexitatea instalării. Un sistem audio standard cu difuzoare și amplificator durează 1-2 zile, în timp ce un sistem premium cu DSP și izolare fonică poate dura 3-5 zile. Plafonul înstelat cu fibră optică necesită 2-3 zile pentru montaj și finisare perfectă. Îți comunicăm exact timpul necesar după evaluarea mașinii.',
  },
  {
    question: 'Ce tip de diagnoză auto efectuați?',
    answer: 'Realizăm diagnoză completă OBD2 cu scanere profesionale pentru toate mărcile auto. Verificăm sistemele electronice, motorul, transmisia, ABS, airbag-uri și alte componente. Primești un raport detaliat cu toate erorile identificate și recomandări clare pentru rezolvare. Diagnosticarea este rapidă și precisă.',
  },
  {
    question: 'Se poate instala orice tip de sistem audio?',
    answer: 'Da! Instalăm toate tipurile de sisteme audio: de la upgrade-uri simple cu difuzoare și amplificatoare, până la sisteme high-end cu procesoare DSP, subwoofer-uri custom și izolare fonică completă. Lucrăm cu branduri premium și adaptăm sistemul perfect la mașina ta pentru sunet optimal.',
  },
  {
    question: 'Oferiți garanție pentru serviciile prestate?',
    answer: 'Da, oferim garanție pentru toate lucrările: 2 ani pentru instalări audio și electrice, 3 ani pentru plafonul înstelat și luminile ambientale, 1 an pentru serviciile de diagnoză și verificări. Toate componentele și piesele instalate vin cu garanția producătorului. Intervenții gratuite în perioada de garanție.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-charcoal py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gray-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gray-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6">
            Întrebări Frecvente
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            Răspunsuri detaliate la cele mai comune întrebări despre serviciile noastre
          </p>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`bg-gradient-to-br from-charcoal to-charcoal-mid border-2 rounded-xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'border-emerald shadow-emerald-glow'
                    : 'border-neutral-700 hover:border-neutral-600'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-5 sm:px-6 lg:px-8 py-5 sm:py-6 flex items-center justify-between text-left hover:bg-white/5 transition-all duration-300 group"
                >
                  <span className="text-base sm:text-lg lg:text-xl font-semibold text-white block leading-snug pr-4">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'rotate-180 text-emerald'
                        : 'text-neutral-500 group-hover:text-neutral-400'
                    }`}
                  />
                </button>

                <div className={`transition-all duration-300 ease-in-out ${
                  isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-5 sm:px-6 lg:px-8 pb-5 sm:pb-6 pt-2">
                    <div className="h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent mb-4 sm:mb-5"></div>
                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base lg:text-lg">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional help section */}
        <div className="mt-12 sm:mt-16 text-center">
          <p className="text-gray-400 text-base sm:text-lg mb-4">
            Nu ai găsit răspunsul pe care îl cauți?
          </p>
          <button className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-silver-glow hover:shadow-silver-glow-lg text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1">
            <Phone className="w-5 h-5" />
            Contactează-ne direct
          </button>
        </div>
      </div>
    </section>
  );
}
