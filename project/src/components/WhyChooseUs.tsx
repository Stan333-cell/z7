import { CheckCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function WhyChooseUs() {
  const features = [
    'Experiență peste 10 ani în personalizări auto',
    'Echipamente profesionale și materiale premium',
    'Servicii rapide, precise și garantate',
    'Consultanță gratuită și suport post-instalare',
    'Excelență în fiecare personalizare',
    'Transformăm vehiculele cu precizie și dedicare'
  ];

  const statistics = [
    {
      number: '10+',
      label: 'Ani Experiență',
    },
    {
      number: '800+',
      label: 'Clienți Mulțumiți',
    },
    {
      number: '100%',
      label: 'Satisfacție Garantată',
    },
  ];

  const [featureVisibleItems, setFeatureVisibleItems] = useState<boolean[]>(
    new Array(features.length).fill(false)
  );
  const [statsVisibleItems, setStatsVisibleItems] = useState<boolean[]>(
    new Array(statistics.length).fill(false)
  );

  const featuresRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px'
    };

    const featuresObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setFeatureVisibleItems(new Array(features.length).fill(true));
        }
      });
    }, observerOptions);

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setStatsVisibleItems(new Array(statistics.length).fill(true));
        }
      });
    }, observerOptions);

    if (featuresRef.current) {
      featuresObserver.observe(featuresRef.current);
    }

    if (statsRef.current) {
      statsObserver.observe(statsRef.current);
    }

    return () => {
      featuresObserver.disconnect();
      statsObserver.disconnect();
    };
  }, [features.length, statistics.length]);

  const handleLearnMore = () => {
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="despre" className="relative py-24 bg-charcoal-dark overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, transparent 48%, rgba(115, 115, 115, 0.1) 49%, rgba(115, 115, 115, 0.1) 51%, transparent 52%)`,
          backgroundSize: '20px 20px',
        }} />
      </div>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <div className="relative z-10">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-6 sm:mb-8 lg:mb-10">
              <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[600px] bg-gradient-to-br from-neutral-900 to-black">
                <div className="absolute inset-0 grid grid-cols-2 gap-4 p-4">
                  <img
                    src="https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Custom car interior"
                    className="rounded-lg object-cover h-full w-full"
                  />
                  <img
                    src="https://images.pexels.com/photos/3972752/pexels-photo-3972752.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Car lights"
                    className="rounded-lg object-cover h-full w-full mt-8"
                  />
                </div>
                <div className="absolute inset-0 bg-black/20"></div>
              </div>

              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 lg:top-6 lg:left-6 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 sm:px-4 sm:py-2">
                <span className="font-semibold text-black text-xs sm:text-sm">
                  Procesul Nostru
                </span>
              </div>
            </div>

            <div ref={statsRef} className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {statistics.map((stat, index) => (
                <div
                  key={index}
                  className={`bg-neutral-900/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 text-center shadow-lg hover:shadow-2xl border border-neutral-700/20 hover:border-neutral-500/60 transition-all duration-700 hover:-translate-y-2 ${
                    statsVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="font-bold text-lg sm:text-xl lg:text-2xl text-neutral-300 mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-neutral-500 text-xs sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-neutral-500 mb-6 font-semibold">DE CE SĂ NE ALEGI</p>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 sm:mb-8 leading-tight text-white text-glow-silver">
              Nu este doar personalizare.{' '}
              <span className="text-neutral-400">Este artă automotivă.</span>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-neutral-400 mb-8 sm:mb-10 lg:mb-12 leading-relaxed">
              ZOBY CUSTOMS s-a născut din pasiunea pentru automobile și dorința de a oferi
              servicii de personalizare care depășesc așteptările. Cu o echipă de specialiști
              dedicați și utilizând cele mai avansate tehnici din industrie, transformăm
              fiecare vehicul într-o operă de artă.
            </p>

            <div ref={featuresRef} className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 lg:mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start transition-all duration-700 ${
                    featureVisibleItems[index] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-silver-light mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-300 text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/40733562810"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto bg-transparent border-2 border-silver hover:border-silver-light hover:shadow-silver-glow text-white font-semibold px-10 py-5 rounded-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 text-sm sm:text-base text-center"
            >
              Programează o consultație
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
