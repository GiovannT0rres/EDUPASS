export function Screen5Tablet() {
  const authorizedChildren = [
    { name: "Ana Souza", class: "3º Ano A", initials: "AS" },
    { name: "Pedro Souza", class: "1º Ano B", initials: "PS" },
    { name: "Luísa Costa", class: "2º Ano C", initials: "LC" },
  ];

  const recentLog = [
    { time: "09:12", event: "Maria Santos — Entrada registrada" },
    { time: "09:05", event: "José Almeida — Saída registrada" },
    { time: "08:47", event: "Carlos Lima — Verificado" },
  ];

  return (
    <div className="w-full h-full bg-gray-100 flex flex-col overflow-hidden" style={{ fontFamily: "monospace" }}>
      {/* Top bar */}
      <div className="bg-gray-900 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 border-2 border-dashed border-gray-500 bg-gray-700 rounded flex items-center justify-center">
            <span style={{ fontSize: "10px", color: "#aaa" }}>★</span>
          </div>
          <div>
            <p style={{ fontSize: "11px", color: "#aaa", letterSpacing: "0.08em", textTransform: "uppercase" }}>Portaria Principal</p>
            <p style={{ fontSize: "13px", color: "white", fontWeight: 700 }}>Sistema de Check-in — Operador</p>
          </div>
        </div>
        {/* Search bar */}
        <div className="flex-1 max-w-md mx-8 bg-gray-700 border-2 border-gray-600 rounded-lg h-10 flex items-center px-4 gap-3">
          <span style={{ fontSize: "12px", color: "#888" }}>🔍</span>
          <div className="flex-1 h-2 bg-gray-600 rounded" />
          <span style={{ fontSize: "10px", color: "#666" }}>Buscar aluno ou autorizado</span>
        </div>
        {/* Time */}
        <div className="text-right">
          <p style={{ fontSize: "18px", color: "white", fontWeight: 700 }}>09:23</p>
          <p style={{ fontSize: "10px", color: "#888" }}>Qua, 25 Mar 2026</p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex gap-4 p-4 overflow-hidden">

        {/* LEFT COLUMN — Profile card */}
        <div className="w-64 flex-shrink-0 flex flex-col gap-3">

          {/* Profile card */}
          <div className="bg-white border-2 border-gray-300 rounded-xl p-5 flex flex-col items-center gap-4">
            {/* Avatar large */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-gray-800 bg-gray-200 flex items-center justify-center">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-gray-300 border border-gray-400" />
                  <div className="w-14 h-5 rounded-t-full bg-gray-300 border border-gray-400" />
                </div>
              </div>
              {/* Verified badge */}
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-gray-700 border-2 border-white flex items-center justify-center">
                <div className="w-2.5 h-1.5 border-b-2 border-l-2 border-white rotate-[-45deg] translate-y-[-1px]" />
              </div>
            </div>

            {/* Name */}
            <div className="text-center">
              <p style={{ fontSize: "16px", fontWeight: 700, color: "#111" }}>Carlos Mendes</p>
              <p style={{ fontSize: "11px", color: "#888" }}>CPF: •••.456.789-••</p>
            </div>

            {/* Status tag */}
            <div className="w-full border-2 border-gray-800 bg-gray-800 rounded-lg py-3 px-3 flex flex-col items-center gap-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-300 border border-gray-400" />
                <p style={{ fontSize: "11px", color: "white", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>Status: VERDE</p>
              </div>
              <p style={{ fontSize: "10px", color: "#aaa", textAlign: "center" }}>Background Check OK</p>
              <div className="w-full border-t border-gray-600 mt-1 pt-1">
                <p style={{ fontSize: "9px", color: "#888", textAlign: "center" }}>iToken verificado • Biometria ✓</p>
              </div>
            </div>

            {/* Meta info */}
            <div className="w-full flex flex-col gap-2">
              {[
                { label: "Relacionado a", value: "3 crianças" },
                { label: "Última visita", value: "24/03/2026" },
                { label: "Total de retiradas", value: "12 visitas" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between border-b border-gray-100 pb-1.5">
                  <span style={{ fontSize: "10px", color: "#aaa" }}>{item.label}</span>
                  <span style={{ fontSize: "10px", color: "#444", fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Log card */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-3 flex-1">
            <p style={{ fontSize: "10px", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>
              Log Recente
            </p>
            {recentLog.map((entry, i) => (
              <div key={i} className="flex items-start gap-2 border-b border-gray-100 pb-2">
                <span style={{ fontSize: "10px", color: "#aaa", flexShrink: 0 }}>{entry.time}</span>
                <span style={{ fontSize: "10px", color: "#555", lineHeight: "1.4" }}>{entry.event}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex-1 flex flex-col gap-3 overflow-hidden">

          {/* Authorized children */}
          <div className="bg-white border-2 border-gray-300 rounded-xl p-5 flex-1 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 style={{ fontSize: "14px", fontWeight: 700, color: "#222" }}>Crianças Autorizadas para Retirada</h2>
                <p style={{ fontSize: "11px", color: "#888" }}>por Carlos Mendes nesta data</p>
              </div>
              <div className="border border-gray-200 bg-gray-50 rounded-lg px-3 py-1">
                <span style={{ fontSize: "11px", color: "#666" }}>{authorizedChildren.length} crianças</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {authorizedChildren.map((child, i) => (
                <div key={i} className="border-2 border-gray-200 rounded-xl px-5 py-4 flex items-center gap-4 bg-gray-50">
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-full bg-gray-200 border-2 border-dashed border-gray-400 flex-shrink-0 flex items-center justify-center">
                    <span style={{ fontSize: "14px", color: "#777", fontWeight: 700 }}>{child.initials}</span>
                  </div>
                  {/* Info */}
                  <div className="flex-1">
                    <p style={{ fontSize: "15px", fontWeight: 700, color: "#222" }}>{child.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="border border-gray-300 bg-white rounded px-2 py-0.5">
                        <span style={{ fontSize: "10px", color: "#666" }}>{child.class}</span>
                      </div>
                      <div className="border border-gray-300 bg-white rounded px-2 py-0.5">
                        <span style={{ fontSize: "10px", color: "#666" }}>Turno: Manhã</span>
                      </div>
                    </div>
                  </div>
                  {/* Checkbox */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-6 border-2 border-gray-300 rounded bg-white" />
                    <span style={{ fontSize: "9px", color: "#aaa" }}>Selecionar</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary notice */}
            <div className="mt-4 border border-dashed border-gray-300 rounded-lg px-4 py-3 flex items-center gap-3 bg-gray-50">
              <div className="w-8 h-8 border-2 border-gray-400 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                <span style={{ fontSize: "12px" }}>ℹ️</span>
              </div>
              <p style={{ fontSize: "11px", color: "#888", lineHeight: "1.5" }}>
                Selecione as crianças que serão retiradas agora. A operação será registrada com data, hora e identificação do operador.
              </p>
            </div>
          </div>

          {/* Primary action button — massive */}
          <div className="flex-shrink-0">
            <div className="bg-gray-900 border-4 border-gray-900 rounded-2xl py-6 px-6 flex items-center justify-center cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border-3 border-white rounded-full flex items-center justify-center">
                  <div className="w-5 h-4 border-b-3 border-l-3 border-white rotate-[-45deg] translate-y-[-2px]" />
                </div>
                <span style={{ fontSize: "18px", color: "white", fontWeight: 800, letterSpacing: "0.02em" }}>
                  Registrar Saída da Criança
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2 px-1">
              <p style={{ fontSize: "10px", color: "#aaa" }}>⚠️ Ação irreversível — exige confirmação biométrica</p>
              <p style={{ fontSize: "10px", color: "#aaa" }}>Operador: Admin #001</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
