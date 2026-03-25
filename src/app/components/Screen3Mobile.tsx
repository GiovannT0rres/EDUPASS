export function Screen3Mobile() {
  const children = [
    { name: "Ana Souza — 3º Ano A", checked: true },
    { name: "Pedro Souza — 1º Ano B", checked: false },
  ];

  return (
    <div className="w-full h-full bg-gray-100 flex flex-col overflow-y-auto" style={{ fontFamily: "monospace" }}>
      {/* Status bar */}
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

      {/* Nav bar */}
      <div className="bg-white border-b-2 border-gray-300 px-4 py-4 flex items-center gap-3">
        <div className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded">
          <div className="w-2 h-2 border-l-2 border-b-2 border-gray-500 rotate-45" />
        </div>
        <div>
          <h1 style={{ fontSize: "17px", fontWeight: 700, color: "#222" }}>Nova Autorização de Retirada</h1>
          <p style={{ fontSize: "10px", color: "#aaa" }}>Gerar iToken de acesso</p>
        </div>
      </div>

      {/* Form area */}
      <div className="flex-1 px-4 pt-5 flex flex-col gap-5 pb-4">

        {/* Nome do Autorizado */}
        <div className="flex flex-col gap-2">
          <label style={{ fontSize: "11px", color: "#555", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
            Nome do Autorizado *
          </label>
          <div className="bg-white border-2 border-gray-300 rounded-lg h-12 px-4 flex items-center gap-3">
            <div className="w-4 h-4 border border-gray-200 rounded flex-shrink-0 bg-gray-100" />
            <div className="flex-1 h-2 bg-gray-200 rounded" />
          </div>
          <p style={{ fontSize: "10px", color: "#aaa" }}>Nome completo como no documento</p>
        </div>

        {/* WhatsApp do Autorizado */}
        <div className="flex flex-col gap-2">
          <label style={{ fontSize: "11px", color: "#555", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
            WhatsApp do Autorizado *
          </label>
          <div className="bg-white border-2 border-gray-300 rounded-lg h-12 px-4 flex items-center gap-3">
            <div className="border border-gray-200 rounded px-1.5 py-0.5 bg-gray-50">
              <span style={{ fontSize: "10px", color: "#777" }}>🇧🇷 +55</span>
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex-1 h-2 bg-gray-200 rounded" />
          </div>
          <p style={{ fontSize: "10px", color: "#aaa" }}>O link de autorização será enviado aqui</p>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-dashed border-gray-300" />

        {/* Selecionar Crianças */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label style={{ fontSize: "11px", color: "#555", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
              Selecionar Crianças *
            </label>
            <span style={{ fontSize: "10px", color: "#aaa" }}>Marque para incluir</span>
          </div>

          <div className="bg-white border-2 border-gray-300 rounded-xl overflow-hidden">
            {children.map((child, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 px-4 py-4 ${i < children.length - 1 ? "border-b-2 border-gray-100" : ""} ${child.checked ? "bg-gray-50" : "bg-white"}`}
              >
                {/* Checkbox */}
                <div className={`w-5 h-5 border-2 rounded flex-shrink-0 flex items-center justify-center ${child.checked ? "border-gray-700 bg-gray-700" : "border-gray-300 bg-white"}`}>
                  {child.checked && <div className="w-2 h-1 border-b-2 border-l-2 border-white rotate-[-45deg] translate-y-[-1px]" />}
                </div>
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-gray-200 border border-dashed border-gray-400 flex-shrink-0 flex items-center justify-center">
                  <span style={{ fontSize: "9px", color: "#888" }}>
                    {child.name.split(" ")[0][0]}{child.name.split(" ")[1][0]}
                  </span>
                </div>
                {/* Name */}
                <div className="flex-1">
                  <p style={{ fontSize: "12px", color: "#333", fontWeight: child.checked ? 600 : 400 }}>{child.name}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: "10px", color: "#aaa" }}>A autorização é válida para as crianças selecionadas</p>
        </div>

        {/* Validity */}
        <div className="flex flex-col gap-2">
          <label style={{ fontSize: "11px", color: "#999", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
            Validade do Token (opcional)
          </label>
          <div className="bg-white border-2 border-gray-200 rounded-lg h-11 px-4 flex items-center justify-between">
            <div className="w-20 h-2 bg-gray-200 rounded" />
            <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center">
              <span style={{ fontSize: "10px", color: "#aaa" }}>📅</span>
            </div>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1 min-h-4" />
      </div>

      {/* Bottom action */}
      <div className="px-4 pb-8 pt-2 bg-white border-t-2 border-gray-200">
        <div className="bg-gray-800 rounded-xl py-4 px-4 flex items-center justify-center">
          <span style={{ fontSize: "13px", color: "white", fontWeight: 600, textAlign: "center" }}>
            Enviar Link de Autorização via WhatsApp
          </span>
        </div>
        <div className="flex items-center justify-center gap-1 mt-3">
          <div className="w-4 h-4 border border-gray-300 rounded-full flex items-center justify-center">
            <span style={{ fontSize: "8px", color: "#aaa" }}>🔒</span>
          </div>
          <p style={{ fontSize: "10px", color: "#aaa" }}>Link criptografado com validade de 24h</p>
        </div>
      </div>
    </div>
  );
}
