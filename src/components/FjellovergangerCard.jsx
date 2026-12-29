export default function FjellovergangerCard() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow">
      <h2 className="text-2xl font-bold mb-6">
        🚧 Fjelloverganger
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <a
          href="https://www.vegvesen.no/trafikk/fjelloverganger/91146625?lat=61.41104&lng=8.81768&zoom=10"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative h-56 rounded-3xl overflow-hidden block"
          style={{
            backgroundImage: "url('/valdresflye.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/45 group-hover:bg-black/35 transition" />

          <div className="relative h-full p-6 flex flex-col justify-end text-white">
            <div className="font-bold text-3xl">
              🏔️ Valdresflye
            </div>

            <div className="flex items-center justify-between gap-2 mt-2">
              <span className="text-white/80">FV51</span>
              <span className="rounded-full bg-white/20 backdrop-blur-sm border border-white/25 px-3 py-1 text-xs font-semibold group-hover:bg-white group-hover:text-slate-900 transition">
                Se status →
              </span>
            </div>
          </div>
        </a>

        <a
          href="https://www.vegvesen.no/trafikk/fjelloverganger/91163580?lat=61.98501&lng=7.53564&zoom=10.31"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative h-56 rounded-3xl overflow-hidden block"
          style={{
            backgroundImage: "url('/strynfjellet.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/45 group-hover:bg-black/35 transition" />

          <div className="relative h-full p-6 flex flex-col justify-end text-white">
            <div className="font-bold text-3xl">
              ❄️ Strynefjellet
            </div>

            <div className="flex items-center justify-between gap-2 mt-2">
              <span className="text-white/80">RV15</span>
              <span className="rounded-full bg-white/20 backdrop-blur-sm border border-white/25 px-3 py-1 text-xs font-semibold group-hover:bg-white group-hover:text-slate-900 transition">
                Se status →
              </span>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
