import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: 'Instalarea plafonului înstelat și a luminilor ambientale a transformat complet interiorul BMW-ului meu. Polish-ul în 2 pași și ceramica pe caroserie sunt incredibile! Chiar de la zgârieturi la WOW!',
    name: 'Mihai Georgescu',
    location: 'București, Romania',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    verified: true,
  },
  {
    quote: 'Retapițarea plafonului și ceramica pe piele au făcut interiorul să arate ca nou. Atenția la detalii este impresionantă. Recomand cu încredere!',
    name: 'Ana Popescu',
    location: 'București, Romania',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    verified: true,
  },
  {
    quote: 'Revopsitul scaunului șofer a fost perfect executat. Echipa de la ZOBY CUSTOMS sunt adevărați profesioniști. Rezultatul a depășit așteptările!',
    name: 'Cristian Marinescu',
    location: 'București, Romania',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    verified: true,
  },
];

const GOOGLE_REVIEWS_URL = 'https://g.page/r/YOUR_GOOGLE_BUSINESS_ID/review';

export default function Testimonials() {
  return (
    <section id="testimoniale" className="bg-charcoal-dark py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-glow-silver">
            Ce spun <span className="text-silver-light">clienții noștri</span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto">
            Nu ne lua doar pe cuvânt. Iată impresiile celor care ne-au ales și au rămas pe deplin mulțumiți.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-2xl p-8 hover:border-neutral-700 hover:bg-neutral-900/70 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="relative flex-shrink-0">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-neutral-700"
                  />
                  {testimonial.verified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-silver-light rounded-full flex items-center justify-center border-2 border-neutral-900">
                      <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg">{testimonial.name}</h3>
                  <p className="text-neutral-500 text-sm">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-neutral-300 text-base leading-relaxed italic">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center space-x-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-600 rounded-full px-6 py-3 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            <div className="flex items-center justify-center w-8 h-8">
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            <span className="text-white font-semibold text-base">Google Reviews</span>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <span className="text-white font-bold text-base">4.9</span>
            <span className="text-neutral-400 text-sm">(127 reviews)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
