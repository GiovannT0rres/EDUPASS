export function Screen4Mobile() {
  const steps = [
    { label: "Level 1", sublabel: "Dados Pessoais", done: true },
    { label: "Level 2", sublabel: "Documentos", active: true },
    { label: "Level 3", sublabel: "Confirmação", done: false },
  ];

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-y-auto" style={{ fontFamily: "monospace" }}>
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

      {/* Top area with stepper */}
      <div className="bg-gray-50 border-b-2 border-gray-200 px-5 pt-5 pb-5">
        {/* Gamification title */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 border-2 border-gray-400 rounded-full bg-gray-200 flex items-center justify-center">
            <span style={{ fontSize: "14px" }}>🏆</span>
          </div>
          <div>
            <p style={{ fontSize: "10px", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase" }}>Acesso Expresso</p>
            <p style={{ fontSize: "12px", color: "#333", fontWeight: 600 }}>Complete seu cadastro para acesso expresso</p>
          </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-0">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1.5 flex-1">
                {/* Step circle */}
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${step.done ? "bg-gray-700 border-gray-700" : step.active ? "bg-white border-gray-600" : "bg-gray-100 border-gray-300"}`}>
                  {step.done ? (
                    <div className="w-3 h-2 border-b-2 border-l-2 border-white rotate-[-45deg] translate-y-[-1px]" />
                  ) : (
                    <span style={{ fontSize: "11px", color: step.active ? "#333" : "#bbb", fontWeight: 700 }}>{i + 1}</span>
                  )}
                </div>
                {/* Step label */}
                <div className="text-center">
                  <p style={{ fontSize: "10px", fontWeight: 700, color: step.active ? "#222" : step.done ? "#555" : "#bbb" }}>{step.label}</p>
                  <p style={{ fontSize: "9px", color: "#aaa" }}>{step.sublabel}</p>
                </div>
              </div>
              {/* Connector */}
              {i < steps.length - 1 && (
                <div className={`h-0.5 flex-shrink-0 mb-5 ${step.done ? "bg-gray-600" : "bg-gray-200"}`} style={{ width: "24px" }} />
              )}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-gray-600 rounded-full" style={{ width: "50%" }} />
        </div>
        <p style={{ fontSize: "10px", color: "#aaa", marginTop: "4px", textAlign: "right" }}>50% concluído</p>
      </div>

      {/* Form content */}
      <div className="flex-1 px-5 pt-5 flex flex-col gap-5">
        <div>
          <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#222" }}>Verificação de Identidade</h2>
          <p style={{ fontSize: "11px", color: "#888", marginTop: "2px" }}>Precisamos validar seus dados para garantir a segurança</p>
        </div>

        {/* CPF */}
        <div className="flex flex-col gap-2">
          <label style={{ fontSize: "11px", color: "#555", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
            CPF *
          </label>
          <div className="bg-gray-50 border-2 border-gray-300 rounded-lg h-12 px-4 flex items-center gap-3">
            <div className="w-4 h-4 border border-gray-200 rounded flex-shrink-0 bg-gray-100" />
            <div className="flex-1 h-2 bg-gray-200 rounded" />
            <div style={{ fontSize: "10px", color: "#ccc" }}>000.000.000-00</div>
          </div>
        </div>

        {/* Data de Nascimento */}
        <div className="flex flex-col gap-2">
          <label style={{ fontSize: "11px", color: "#555", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
            Data de Nascimento *
          </label>
          <div className="bg-gray-50 border-2 border-gray-300 rounded-lg h-12 px-4 flex items-center gap-3">
            <div className="w-4 h-4 border border-gray-200 rounded flex-shrink-0 bg-gray-100" />
            <div className="flex-1 h-2 bg-gray-200 rounded" />
            <div style={{ fontSize: "10px", color: "#ccc" }}>📅 DD/MM/AAAA</div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-dashed border-gray-200" />

        {/* Upload area label */}
        <div>
          <p style={{ fontSize: "11px", color: "#555", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>Documentos de Verificação *</p>
          <p style={{ fontSize: "10px", color: "#aaa", marginTop: "2px" }}>Envie os documentos abaixo para validação</p>
        </div>

        {/* Upload CNH */}
        <div className="flex flex-col gap-2">
          <div className="border-2 border-dashed border-gray-400 bg-gray-50 rounded-xl p-5 flex flex-col items-center justify-center gap-3">
            <div className="w-14 h-10 border-2 border-gray-400 bg-gray-200 rounded flex items-center justify-center">
              <div className="flex flex-col gap-1 items-center">
                <div className="w-7 h-4 border border-gray-500 rounded-sm bg-gray-300" />
                <div className="w-3 h-1 bg-gray-400 rounded-sm" />
              </div>
            </div>
            <div className="text-center">
              <p style={{ fontSize: "13px", fontWeight: 700, color: "#555" }}>📸 Enviar foto da CNH</p>
              <p style={{ fontSize: "10px", color: "#aaa", marginTop: "2px" }}>Frente e verso • JPG, PNG</p>
            </div>
            <div className="border border-gray-300 bg-white rounded-lg px-4 py-2">
              <span style={{ fontSize: "11px", color: "#666" }}>Escolher arquivo</span>
            </div>
          </div>
        </div>

        {/* Upload Selfie */}
        <div className="flex flex-col gap-2">
          <div className="border-2 border-dashed border-gray-400 bg-gray-50 rounded-xl p-5 flex flex-col items-center justify-center gap-3">
            <div className="w-14 h-14 border-2 border-dashed border-gray-400 rounded-full bg-gray-200 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-gray-400 rounded-full bg-gray-300" />
            </div>
            <div className="text-center">
              <p style={{ fontSize: "13px", fontWeight: 700, color: "#555" }}>🤳 Tirar uma Selfie</p>
              <p style={{ fontSize: "10px", color: "#aaa", marginTop: "2px" }}>Foto em tempo real • Boa iluminação</p>
            </div>
            <div className="flex items-center gap-2 border border-gray-300 bg-white rounded-lg px-4 py-2">
              <div className="w-3 h-3 border border-gray-400 rounded-full" />
              <span style={{ fontSize: "11px", color: "#666" }}>Abrir câmera</span>
            </div>
          </div>
        </div>

        {/* Security note */}
        <div className="border border-gray-200 rounded-lg p-3 bg-gray-50 flex gap-2">
          <span style={{ fontSize: "12px" }}>🔒</span>
          <p style={{ fontSize: "10px", color: "#888", lineHeight: "1.5" }}>
            Seus dados são protegidos com criptografia de ponta. Usamos reconhecimento facial apenas para verificação de identidade.
          </p>
        </div>

        <div className="min-h-4" />
      </div>

      {/* Bottom CTA */}
      <div className="px-5 pb-8 pt-3 bg-white border-t-2 border-gray-200">
        <div className="bg-gray-800 rounded-xl py-4 flex items-center justify-center">
          <span style={{ fontSize: "14px", color: "white", fontWeight: 700 }}>Concluir Cadastro</span>
        </div>
        <div className="flex items-center justify-center gap-3 mt-3">
          <div className="h-1.5 w-16 bg-gray-700 rounded-full" />
          <div className="h-1.5 w-16 bg-gray-200 rounded-full" />
          <div className="h-1.5 w-16 bg-gray-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}
