import { Instagram, ExternalLink } from 'lucide-react';

const galleryImages = [
  {
    url: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Custom Interior',
  },
  {
    url: 'https://images.pexels.com/photos/3311574/pexels-photo-3311574.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Ambient Lighting',
  },
  {
    url: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Dashboard Setup',
  },
  {
    url: 'https://images.pexels.com/photos/2526127/pexels-photo-2526127.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Sound System',
  },
  {
    url: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Exterior Detail',
  },
  {
    url: 'https://images.pexels.com/photos/3972752/pexels-photo-3972752.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Night Mode',
  },
];

const INSTAGRAM_URL = 'https://www.instagram.com/zobycustoms/';

export default function Gallery() {
  return (
    <section id="galerie" className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-widest text-neutral-500 mb-4 font-semibold">
            GALERIE
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-glow-silver">
            Vezi Rezultatele
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto">
            Fiecare mașină spune o poveste. Iată câteva dintre ale noastre.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-16">
          {galleryImages.map((image, index) => (
            <a
              key={index}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer bg-neutral-900"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/60">
                <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-silver/40 shadow-silver-glow">
                  <Instagram className="w-5 h-5 text-silver-light" />
                  <span className="text-white font-medium">Vezi pe Instagram</span>
                  <ExternalLink className="w-4 h-4 text-silver-light" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-lg font-semibold">
                  {image.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-neutral-800"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="bg-black px-6">
              <p className="text-neutral-400 text-lg">
                Urmărește-ne și vezi creațiile zilnice
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-4 bg-neutral-900/50 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-600 rounded-2xl px-8 py-6 transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 group-hover:shadow-lg group-hover:shadow-pink-500/50 transition-shadow duration-300">
              <Instagram className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-white font-semibold text-lg">Urmărește pe Instagram</p>
              <p className="text-neutral-400 text-sm">@zobycustoms</p>
            </div>
            <ExternalLink className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
