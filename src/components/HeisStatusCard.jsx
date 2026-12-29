import useHeisStatus from "../Hooks/useHeisStatus";

export default function HeisStatusCard({
  raudalenData = {
    temp: "0°",
    vind: "5 m/s",
    vaerIkon: "⛅",
    infoUrl: "https://www.raudalen.no/",
    heisUrl: "https://www.raudalen.no/",
    skibussUrl: "https://beito.com/rutetider-for-gratis-skibuss/",
  },
}) {
  const { status, lastUpdated } = useHeisStatus();

  return (
    <div className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl shadow-lg p-4 md:p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
          🚠 Heisstatus
        </h2>

        {lastUpdated && (
          <div className="text-xs text-slate-500 dark:text-slate-300">
            🔄 {lastUpdated}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* BEITOSTØLEN */}
        <div
          className="relative overflow-hidden rounded-2xl min-h-[240px]"
          style={{
            backgroundImage: "url('/Beitoheis.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/30" />

          <div className="relative z-10 p-5 text-white h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg md:text-xl font-bold">
                  🎿 Beitostølen
                </h3>

                <span className="font-semibold text-sm">
                  {status?.resortOpen ? "🟢 Åpent" : "🔴 Stengt"}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  🚠 Heiser:{" "}
                  <strong>
                    {status?.liftsOpen ?? "--"}/{status?.liftsTotal ?? "--"}
                  </strong>
                </div>

                <div>
                  ⛷️ Nedfarter:{" "}
                  <strong>
                    {status?.slopesOpen ?? "--"}/{status?.slopesTotal ?? "--"}
                  </strong>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <a
                href="https://beito.skiperformance.com/no/Vinter/shopp#/no/Vinter/buy?skugroup_id=3966"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700 transition"
              >
                🎟️ Billett
              </a>

              <a
                href="https://beito.com/apningstider-for-heisen/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
              >
                🕒 Åpningstider
              </a>
            </div>
          </div>
        </div>

        {/* RAUDALEN ALPINSENTER */}
        <div className="relative overflow-hidden rounded-2xl min-h-[240px] bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-950 border border-white/15">
          <div className="relative z-10 p-5 text-white h-full flex flex-col justify-between">
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
                <span>🏔️</span>
                <span>Raudalen Alpinsenter</span>
              </h3>

              {/* Temp / Vind / Vær */}
              <div className="grid grid-cols-3 rounded-2xl bg-black/40 border border-white/10 py-3 px-2 text-center divide-x divide-white/15">
                <div className="px-2">
                  <div className="text-xs text-white/70">Temp</div>
                  <div className="text-lg font-bold mt-0.5">
                    {raudalenData.temp}
                  </div>
                </div>

                <div className="px-2">
                  <div className="text-xs text-white/70">Vind</div>
                  <div className="text-lg font-bold mt-0.5">
                    {raudalenData.vind}
                  </div>
                </div>

                <div className="px-2">
                  <div className="text-xs text-white/70">Vær</div>
                  <div className="text-lg font-bold mt-0.5">
                    {raudalenData.vaerIkon}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <a
                href={raudalenData.infoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-3 py-2 text-sm transition"
              >
                Info
              </a>

              <a
                href={raudalenData.heisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold px-3 py-2 text-sm transition"
              >
                Heisstatus
              </a>

              <a
                href={raudalenData.skibussUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium px-3 py-2 text-sm transition"
              >
                🚌 Gratis skibuss
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500 dark:text-slate-300">
        🔄 Oppdateres automatisk hvert 5. minutt
        {lastUpdated && ` • Sist oppdatert ${lastUpdated}`}
      </div>
    </div>
  );
}
