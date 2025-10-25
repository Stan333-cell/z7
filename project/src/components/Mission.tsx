export default function Mission() {
  return (
    <section className="relative bg-charcoal py-16 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-blue-500/10 blur-[100px] rounded-full animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      </div>

      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-10 left-1/4 w-32 h-32 border border-neutral-700 rounded-full animate-[spin_20s_linear_infinite]" />
        <div className="absolute bottom-20 right-1/3 w-24 h-24 border border-neutral-700 rotate-45 animate-[spin_15s_linear_infinite_reverse]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6">
        <div className="text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards] text-glow-silver">
            De peste <span className="bg-gradient-to-r from-silver-light to-silver bg-clip-text text-transparent text-glow-silver-lg">10 ani</span>, transformăm mașinile în experiențe <span className="bg-gradient-to-r from-silver to-silver-light bg-clip-text text-transparent text-glow-silver-lg">unice</span>.
          </h2>

          <p className="text-lg md:text-xl text-neutral-400 italic max-w-2xl mx-auto opacity-0 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]">
            Retrofit, diagnoză și personalizare auto cu precizie și pasiune.
          </p>

          <div className="h-px w-20 mx-auto bg-gradient-to-r from-transparent via-silver/60 to-transparent opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards] shadow-silver-glow" />

          <p className="text-base md:text-lg text-white font-semibold tracking-wide opacity-0 animate-[fadeInUp_0.8s_ease-out_0.8s_forwards]">
            Asta este semnătura <span className="text-silver-light">ZOBY CUSTOMS</span>.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
