export default function HeisStatusCard({
  status,
  lastUpdated,
  raudalenData = {
    temp: "0°",
    vind: "5 m/s",
    vaerIkon: "⛅",
    infoUrl: "https://www.raudalen.no/",
    heisUrl: "https://www.raudalen.no/",
    skibussUrl: "https://beito.com/rutetider-for-gratis-skibuss/",
  },
}) {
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
