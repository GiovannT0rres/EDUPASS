export function Screen2Mobile() {
  const children = [
    { name: "Ana Souza", class: "3º Ano A", initials: "AS" },
    { name: "Pedro Souza", class: "1º Ano B", initials: "PS" },
  ];

  const authorized = [
    { name: "Vó Maria Souza", relation: "Avó" },
    { name: "Tio Carlos Pereira", relation: "Tio" },
    { name: "Babá Joana Lima", relation: "Cuidadora" },
  ];

  return (
    <div className="w-full h-full bg-gray-100 flex flex-col overflow-y-auto" style={{ fontFamily: "monospace" }}>
      {/* Status bar placeholder */}
      <div className="bg-gray-800 px-4 py-1.5 flex items-center justify-between">
        <span style={{ fontSize: "10px", color: "#ccc" }}>9:41</span>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5 items-end">
            {[2, 3, 4, 5].map(h => (
              <div key={h} className="w-1 bg-gray-300 rounded-sm" style={{ height: `${h * 2}px` }} />
            ))}
          </div>
          <div className="w-5 h-2.5 border border-gray-300 rounded-sm relative">
            <div className="absolute inset-0.5 right-1 bg-gray-300 rounded-sm" />
            <div className="absolute right-[-3px] top-0.5 w-1 h-1.5 bg-gray-300 rounded-r-sm" />
          </div>
        </div>
      </div>

      {/* App header */}
      <div className="bg-white border-b-2 border-gray-300 px-5 pt-4 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 style={{ fontSize: "20px", fontWeight: 700, color: "#222" }}>Meus Filhos</h1>
            <p style={{ fontSize: "11px", color: "#999" }}>Responsável Principal</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gray-200 border-2 border-gray-300 flex items-center justify-center">
            <span style={{ fontSize: "13px", color: "#666" }}>RS</span>
          </div>
        </div>
      </div>

      {/* Children cards */}
      <div className="px-4 pt-5 flex flex-col gap-3">
        <p style={{ fontSize: "11px", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "2px" }}>
          Crianças cadastradas
        </p>
        {children.map((child, i) => (
          <div key={i} className="bg-white border-2 border-gray-300 rounded-xl px-4 py-4 flex items-center gap-4">
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-dashed border-gray-400 flex-shrink-0 flex items-center justify-center">
              <span style={{ fontSize: "12px", color: "#777", fontWeight: 600 }}>{child.initials}</span>
            </div>
            {/* Info */}
            <div className="flex-1">
              <div className="w-28 h-2.5 bg-gray-300 rounded mb-2" />
              <p style={{ fontSize: "12px", color: "#555", fontWeight: 600 }}>{child.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="border border-gray-300 rounded px-2 py-0.5 bg-gray-100">
                  <span style={{ fontSize: "10px", color: "#777" }}>{child.class}</span>
                </div>
                <div className="w-2 h-2 rounded-full bg-gray-400" />
                <span style={{ fontSize: "10px", color: "#aaa" }}>ID #{1000 + i}</span>
              </div>
            </div>
            {/* Chevron */}
            <div className="flex flex-col gap-1">
              <div className="w-4 h-4 flex items-center justify-center">
                <div className="w-2 h-2 border-r-2 border-t-2 border-gray-400 rotate-45" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add authorized button */}
      <div className="px-4 pt-5">
        <div className="bg-gray-800 rounded-xl py-4 px-4 flex items-center justify-center border-2 border-gray-800">
          <span style={{ fontSize: "13px", color: "white", fontWeight: 600, textAlign: "center" }}>
            ➕ Adicionar Pessoa Autorizada (Gerar iToken)
          </span>
        </div>
        <p style={{ fontSize: "10px", color: "#aaa", textAlign: "center", marginTop: "6px" }}>
          Um link seguro será gerado e enviado via WhatsApp
        </p>
      </div>

      {/* Divider */}
      <div className="mx-4 mt-6 border-t-2 border-dashed border-gray-300" />

      {/* Authorized people list */}
      <div className="px-4 pt-5 pb-8 flex flex-col gap-3">
        <div className="flex items-center justify-between mb-1">
          <p style={{ fontSize: "11px", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Autorizados Ativos
          </p>
          <span style={{ fontSize: "10px", color: "#aaa" }}>{authorized.length} pessoas</span>
        </div>

        {authorized.map((person, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg px-4 py-3 flex items-center gap-3">
            {/* Avatar small */}
            <div className="w-8 h-8 rounded-full bg-gray-200 border border-dashed border-gray-400 flex-shrink-0 flex items-center justify-center">
              <span style={{ fontSize: "9px", color: "#888" }}>
                {person.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
              </span>
            </div>
            {/* Info */}
            <div className="flex-1">
              <p style={{ fontSize: "12px", color: "#333", fontWeight: 600 }}>{person.name}</p>
              <p style={{ fontSize: "10px", color: "#aaa" }}>{person.relation} • iToken ativo</p>
            </div>
            {/* Status dot + Revogar */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-400" />
              <button style={{ fontSize: "11px", color: "#555", textDecoration: "underline", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>
                Revogar
              </button>
            </div>
          </div>
        ))}

        {/* Empty state hint */}
        <div className="border border-dashed border-gray-200 rounded-lg p-3 flex items-center justify-center">
          <span style={{ fontSize: "11px", color: "#ccc" }}>+ Mais autorizados aparecerão aqui</span>
        </div>
      </div>
    </div>
  );
}
