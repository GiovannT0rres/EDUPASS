import { useState } from "react";
import { Screen1Desktop } from "./components/Screen1Desktop";
import { Screen5Tablet } from "./components/Screen5Tablet";

type DesktopScreenId = 1 | 5;

const DESKTOP_SCREENS: {
  id: DesktopScreenId;
  label: string;
  tag: string;
  description: string;
  device: "desktop" | "tablet";
}[] = [
  {
    id: 1,
    label: "Tela 1",
    tag: "Cadastro de Aluno",
    description: "Visão da Escola — Concierge/Admin",
    device: "desktop",
  },
  {
    id: 5,
    label: "Tela 5",
    tag: "Check-in Portaria",
    description: "Operador na Catraca — Tablet",
    device: "tablet",
  },
];

function DeviceIcon({ device }: { device: "desktop" | "tablet" }) {
  if (device === "desktop") {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="1" width="12" height="9" rx="1" />
        <line x1="4" y1="13" x2="10" y2="13" />
        <line x1="7" y1="10" x2="7" y2="13" />
      </svg>
    );
  }
  return (
    <svg width="14" height="11" viewBox="0 0 14 11" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="1" width="12" height="8" rx="1" />
      <line x1="4" y1="10" x2="10" y2="10" />
    </svg>
  );
}

function DeviceFrame({
  device,
  children,
}: {
  device: "desktop" | "tablet";
  children: React.ReactNode;
}) {
  if (device === "desktop") {
    return (
      <div className="flex flex-col items-center w-full h-full">
        <div
          className="bg-gray-300 border-4 border-gray-400 rounded-xl overflow-hidden shadow-2xl flex flex-col"
          style={{ width: "min(100%, 1000px)", height: "min(calc(100% - 40px), 680px)" }}
        >
          <div className="bg-gray-200 border-b-2 border-gray-400 px-3 py-2 flex items-center gap-2 flex-shrink-0">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <div className="w-3 h-3 rounded-full bg-gray-400" />
            </div>
            <div className="flex-1 bg-white border border-gray-300 rounded h-6 mx-2 flex items-center px-3">
              <span style={{ fontSize: "10px", color: "#aaa", fontFamily: "monospace" }}>
                🔒 escola.sistema.app/cadastro-aluno
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">{children}</div>
        </div>
        <div className="flex flex-col items-center" style={{ marginTop: "4px" }}>
          <div className="w-12 h-5 bg-gray-300 border-l-4 border-r-4 border-gray-400" />
          <div className="w-28 h-2 bg-gray-400 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div
        className="bg-gray-800 rounded-2xl border-4 border-gray-700 shadow-2xl flex flex-col overflow-hidden"
        style={{ width: "min(100%, 900px)", height: "min(680px, calc(100% - 32px))" }}
      >
        <div className="flex-shrink-0 flex justify-end px-5 py-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-600 border border-gray-500" />
        </div>
        <div className="flex-1 overflow-hidden mx-2 mb-2 rounded-xl bg-white">{children}</div>
      </div>
    </div>
  );
}

function renderDesktopScreen(id: DesktopScreenId) {
  switch (id) {
    case 1: return <Screen1Desktop />;
    case 5: return <Screen5Tablet />;
  }
}

export function DesktopView() {
  const [active, setActive] = useState<DesktopScreenId>(1);
  const currentScreen = DESKTOP_SCREENS.find((s) => s.id === active)!;

  return (
    <div
      className="w-screen h-screen flex flex-col bg-gray-50 overflow-hidden"
      style={{ fontFamily: "monospace" }}
    >
      {/* Top navigation bar */}
      <nav className="flex-shrink-0 bg-white border-b-2 border-gray-300 px-4 py-0 flex items-stretch">
        {/* Brand */}
        <div className="flex items-center gap-3 pr-6 border-r border-gray-200 mr-3">
          <div className="w-7 h-7 bg-gray-800 rounded flex items-center justify-center">
            <span style={{ fontSize: "12px", color: "white" }}>★</span>
          </div>
          <div>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#111", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              EduPass
            </p>
            <p style={{ fontSize: "9px", color: "#aaa", letterSpacing: "0.03em" }}>Wireframes v1.0</p>
          </div>
        </div>

        {/* Screen tabs */}
        <div className="flex items-stretch gap-0.5">
          {DESKTOP_SCREENS.map((screen) => (
            <button
              key={screen.id}
              onClick={() => setActive(screen.id)}
              className={`flex items-center gap-2 px-4 py-3 border-b-[3px] transition-all ${
                active === screen.id
                  ? "border-gray-800 bg-gray-50"
                  : "border-transparent hover:bg-gray-50"
              }`}
              style={{ background: "none", cursor: "pointer" }}
            >
              <div className={active === screen.id ? "text-gray-800" : "text-gray-400"}>
                <DeviceIcon device={screen.device} />
              </div>
              <div className="text-left">
                <p
                  style={{
                    fontSize: "11px",
                    fontWeight: active === screen.id ? 700 : 500,
                    color: active === screen.id ? "#111" : "#888",
                    lineHeight: "1.2",
                  }}
                >
                  {screen.label}
                </p>
                <p style={{ fontSize: "9px", color: active === screen.id ? "#555" : "#bbb", lineHeight: "1.2" }}>
                  {screen.tag}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Right side — device badge */}
        <div className="ml-auto flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 border border-gray-300 rounded px-2.5 py-1 bg-gray-100">
              <DeviceIcon device={currentScreen.device} />
              <span style={{ fontSize: "10px", color: "#666", textTransform: "capitalize" }}>
                {currentScreen.device === "desktop" ? "Desktop" : "Tablet"}
              </span>
            </div>
            <div className="border border-gray-200 rounded px-2.5 py-1 bg-gray-50">
              <span style={{ fontSize: "10px", color: "#aaa" }}>Low-fi • Grayscale</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Screen description bar */}
      <div className="flex-shrink-0 bg-gray-100 border-b border-gray-200 px-6 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
            <span style={{ fontSize: "10px", color: "white", fontWeight: 700 }}>{active}</span>
          </div>
          <p style={{ fontSize: "12px", color: "#555", fontWeight: 600 }}>{currentScreen.description}</p>
          <span style={{ fontSize: "11px", color: "#aaa" }}>—</span>
          <p style={{ fontSize: "11px", color: "#aaa" }}>{currentScreen.tag}</p>
        </div>
        {/* Dot indicators */}
        <div className="flex items-center gap-1">
          {DESKTOP_SCREENS.map((s) => (
            <div
              key={s.id}
              onClick={() => setActive(s.id)}
              className="cursor-pointer rounded-full transition-all"
              style={{
                width: active === s.id ? "20px" : "6px",
                height: "6px",
                background: active === s.id ? "#333" : "#ccc",
              }}
            />
          ))}
        </div>
      </div>

      {/* Canvas area */}
      <div
        className="flex-1 overflow-hidden bg-[#e8e8e8] p-6"
        style={{
          backgroundImage: "radial-gradient(circle, #ccc 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <DeviceFrame device={currentScreen.device}>
          {renderDesktopScreen(active)}
        </DeviceFrame>
      </div>
    </div>
  );
}
