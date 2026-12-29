import { useState } from "react";

export default function FjellturerCard() {
  const [valgtTur, setValgtTur] = useState(null);

  const turer = [
    { navn: "🥾 Synshorn", bilde: "/Synshorn.jpg" },
    { navn: "🥾 Bitihorn", bilde: "/Bitihorn.jpg" },
    { navn: "🥾 Knutshøe", bilde: "/Knutshøe.jpg" },
    { navn: "🚵 Slettefjellet", bilde: "/Slettefjell.jpg" },
    { navn: "🥾 Besseggen", bilde: "/Besseggen.jpg" },
    { navn: "🚵 Øyangen rundt", bilde: "/Øyangen.jpg" },
  ];

  return (
    <>
      <div
        className="rounded-2xl overflow-hidden shadow-md text-white"
        style={{
          backgroundImage: "url('/Sko.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-black/50 p-5">
          <h2 className="mb-3 text-xl font-bold">
            🥾 Fjellturer ved Beitostølen
          </h2>

          <div className="grid grid-cols-2 gap-2.5">
            {turer.map((tur) => (
              <button
                key={tur.navn}
                type="button"
                onClick={() => setValgtTur(tur)}
                className="group w-full flex items-center justify-between gap-2 rounded-lg bg-white/10 px-3 py-2 text-left text-sm sm:text-base font-medium transition hover:bg-white/20 cursor-pointer"
              >
                <span>{tur.navn}</span>
                <span className="text-white/70 group-hover:translate-x-0.5 transition-transform">
                  →
                </span>
              </button>
            ))}
          </div>

          <p className="mt-3 text-xs sm:text-sm text-slate-200">
            Klikk på en tur for å åpne turinformasjon.
          </p>
        </div>
      </div>

      {/* Modal / Lightbox */}
      {valgtTur && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setValgtTur(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl bg-slate-900 p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-3 py-2 text-white">
              <span className="font-bold text-lg">{valgtTur.navn}</span>
              <button
                type="button"
                onClick={() => setValgtTur(null)}
                className="rounded-lg bg-white/10 px-3 py-1 text-sm font-semibold hover:bg-white/20 transition cursor-pointer"
              >
                ✕ Lukk
              </button>
            </div>
            <img
              src={valgtTur.bilde}
              alt={valgtTur.navn}
              className="max-h-[80vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
