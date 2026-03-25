export function Screen1Desktop() {
  return (
    <div className="w-full h-full bg-white flex flex-col" style={{ fontFamily: "monospace" }}>
      {/* Top Header */}
      <header className="border-b-2 border-gray-400 bg-gray-100 px-8 py-4 flex items-center gap-6">
        {/* Logo placeholder */}
        <div className="w-14 h-14 border-2 border-dashed border-gray-400 bg-gray-200 flex items-center justify-center rounded">
          <span className="text-gray-400 text-xs text-center leading-tight">LOGO</span>
        </div>
        <div>
          <h1 className="text-gray-800" style={{ fontSize: "20px", fontWeight: 600 }}>Cadastro de Aluno</h1>
          <p className="text-gray-500" style={{ fontSize: "12px" }}>Sistema de Gestão Escolar — Painel Administrativo</p>
        </div>
        {/* Nav placeholders */}
        <div className="ml-auto flex items-center gap-4">
          <div className="w-24 h-7 bg-gray-200 border border-gray-300 rounded" />
          <div className="w-24 h-7 bg-gray-200 border border-gray-300 rounded" />
          <div className="w-8 h-8 rounded-full bg-gray-300 border border-gray-400" />
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="px-8 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2" style={{ fontSize: "12px", color: "#888" }}>
          <span>Dashboard</span>
          <span>/</span>
          <span>Alunos</span>
          <span>/</span>
          <span style={{ color: "#333" }}>Novo Cadastro</span>
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-gray-50 px-8 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Form card */}
          <div className="bg-white border-2 border-gray-300 rounded-lg p-8">
            <div className="mb-6 pb-4 border-b border-gray-200">
              <h2 style={{ fontSize: "16px", color: "#333", fontWeight: 600 }}>Informações do Aluno e Responsável</h2>
              <p style={{ fontSize: "12px", color: "#888", marginTop: "4px" }}>Preencha todos os campos obrigatórios para concluir o cadastro.</p>
            </div>

            <div className="flex gap-8">
              {/* Left column - form fields */}
              <div className="flex-1 flex flex-col gap-6">
                {/* Nome da Criança */}
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: "12px", color: "#555", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    Nome da Criança *
                  </label>
                  <div className="h-10 border-2 border-gray-300 bg-gray-50 rounded px-3 flex items-center gap-2">
                    <div className="w-3 h-3 border border-gray-300 rounded-sm flex-shrink-0" />
                    <div className="flex-1 h-2 bg-gray-200 rounded" />
                  </div>
                </div>

                {/* Turma/Série */}
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: "12px", color: "#555", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    Turma / Série *
                  </label>
                  <div className="h-10 border-2 border-gray-300 bg-gray-50 rounded px-3 flex items-center justify-between">
                    <div className="w-24 h-2 bg-gray-200 rounded" />
                    <div className="w-3 h-3 border-l-2 border-b-2 border-gray-400 rotate-[-45deg] translate-y-[-2px]" />
                  </div>
                  <p style={{ fontSize: "11px", color: "#aaa" }}>Selecione a turma correspondente</p>
                </div>

                {/* CPF do Responsável */}
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: "12px", color: "#555", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    CPF do Responsável Principal *
                  </label>
                  <div className="h-10 border-2 border-gray-300 bg-gray-50 rounded px-3 flex items-center gap-2">
                    <div className="w-3 h-3 border border-gray-300 rounded-sm flex-shrink-0" />
                    <div className="w-32 h-2 bg-gray-200 rounded" />
                    <div className="ml-auto" style={{ fontSize: "11px", color: "#bbb" }}>000.000.000-00</div>
                  </div>
                </div>

                {/* WhatsApp do Responsável */}
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: "12px", color: "#555", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    WhatsApp do Responsável *
                  </label>
                  <div className="h-10 border-2 border-gray-300 bg-gray-50 rounded px-3 flex items-center gap-2">
                    <div className="border border-gray-300 rounded px-1" style={{ fontSize: "10px", color: "#777" }}>🇧🇷 +55</div>
                    <div className="w-1 h-5 bg-gray-200" />
                    <div className="w-28 h-2 bg-gray-200 rounded" />
                    <div className="ml-auto" style={{ fontSize: "11px", color: "#bbb" }}>(00) 00000-0000</div>
                  </div>
                  <p style={{ fontSize: "11px", color: "#aaa" }}>O convite será enviado para este número</p>
                </div>

                {/* Divider */}
                <div className="border-t border-dashed border-gray-200 pt-2" />

                {/* Optional section */}
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: "12px", color: "#999", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    Observações (opcional)
                  </label>
                  <div className="h-16 border-2 border-gray-200 bg-gray-50 rounded px-3 py-2 flex flex-col gap-2">
                    <div className="w-3/4 h-2 bg-gray-200 rounded" />
                    <div className="w-1/2 h-2 bg-gray-200 rounded" />
                  </div>
                </div>
              </div>

              {/* Right column - photo upload */}
              <div className="w-52 flex flex-col gap-4">
                <label style={{ fontSize: "12px", color: "#555", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                  Foto da Criança
                </label>
                {/* Upload area */}
                <div className="border-2 border-dashed border-gray-400 bg-gray-50 rounded-lg flex flex-col items-center justify-center gap-3 p-4" style={{ minHeight: "180px" }}>
                  {/* Icon placeholder */}
                  <div className="w-14 h-14 border-2 border-gray-300 rounded-full bg-gray-200 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-6 h-5 border-2 border-gray-400 rounded" />
                      <div className="w-3 h-3 border-2 border-gray-400 rounded-full" />
                    </div>
                  </div>
                  <div className="text-center">
                    <p style={{ fontSize: "11px", color: "#666", fontWeight: 600 }}>Clique para upload</p>
                    <p style={{ fontSize: "10px", color: "#aaa", marginTop: "2px" }}>ou arraste aqui</p>
                  </div>
                  <p style={{ fontSize: "10px", color: "#bbb" }}>PNG, JPG até 5MB</p>
                </div>

                {/* Format hint */}
                <div className="border border-gray-200 bg-gray-50 rounded p-3">
                  <p style={{ fontSize: "10px", color: "#888", lineHeight: "1.5" }}>
                    📌 Recomendado: foto 3×4 com fundo claro, rosto visível.
                  </p>
                </div>

                {/* Checklist */}
                <div className="flex flex-col gap-2">
                  {["Nome preenchido", "CPF validado", "WhatsApp confirmado"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-gray-300 rounded flex-shrink-0 bg-gray-100" />
                      <span style={{ fontSize: "11px", color: "#888" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="mt-8 pt-6 border-t-2 border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-24 h-9 border-2 border-gray-300 bg-white rounded flex items-center justify-center">
                  <span style={{ fontSize: "12px", color: "#888" }}>Cancelar</span>
                </div>
                <div className="w-28 h-9 border-2 border-gray-300 bg-gray-100 rounded flex items-center justify-center">
                  <span style={{ fontSize: "12px", color: "#666" }}>Salvar Rascunho</span>
                </div>
              </div>
              {/* Primary CTA */}
              <div className="bg-gray-800 rounded-lg px-6 h-11 flex items-center justify-center cursor-pointer border-2 border-gray-800">
                <span style={{ fontSize: "13px", color: "white", fontWeight: 600, letterSpacing: "0.02em" }}>
                  ✓ Salvar e Enviar Convite ao Responsável
                </span>
              </div>
            </div>
          </div>

          {/* Info note */}
          <div className="mt-4 border border-gray-300 border-dashed rounded p-4 bg-white flex gap-3">
            <div className="w-4 h-4 border-2 border-gray-400 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5">
              <span style={{ fontSize: "9px", color: "#666" }}>i</span>
            </div>
            <p style={{ fontSize: "11px", color: "#888", lineHeight: "1.6" }}>
              Após salvar, o responsável receberá um link via WhatsApp para confirmar o cadastro e criar sua conta no app. O aluno só será ativado após a confirmação do responsável.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
