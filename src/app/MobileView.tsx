import { useState } from "react";
import { Screen2Mobile } from "./components/Screen2Mobile";
import { Screen3Mobile } from "./components/Screen3Mobile";
import { Screen4Mobile } from "./components/Screen4Mobile";

type MobileScreenId = 2 | 3 | 4;

const MOBILE_SCREENS: {
  id: MobileScreenId;
  label: string;
  tag: string;
}[] = [
  { id: 2, label: "Tela 1", tag: "Meus Filhos" },
  { id: 3, label: "Tela 2", tag: "Nova Autorização" },
  { id: 4, label: "Tela 3", tag: "Cadastro iToken" },
];

function renderMobileScreen(id: MobileScreenId) {
  switch (id) {
    case 2: return <Screen2Mobile />;
    case 3: return <Screen3Mobile />;
    case 4: return <Screen4Mobile />;
  }
}

export function MobileView() {
  const [active, setActive] = useState<MobileScreenId>(2);
  const currentIndex = MOBILE_SCREENS.findIndex(s => s.id === active);

  const goNext = () => {
    if (currentIndex < MOBILE_SCREENS.length - 1) {
      setActive(MOBILE_SCREENS[currentIndex + 1].id);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setActive(MOBILE_SCREENS[currentIndex - 1].id);
    }
  };

  const current = MOBILE_SCREENS[currentIndex];

  return (
    <div
      style={{
        width: "100vw",
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#f1f5f9",
        fontFamily: "monospace",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          flexShrink: 0,
          background: "#1e293b",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 24,
              height: 24,
              background: "#f8fafc",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
            }}
          >
            ★
          </div>
          <span style={{ color: "#f8fafc", fontSize: 12, fontWeight: 700, letterSpacing: "0.05em" }}>
            EduPass
          </span>
        </div>
        <span style={{ color: "#94a3b8", fontSize: 10 }}>
          {current.tag}
        </span>
      </div>

      {/* Screen content */}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        {renderMobileScreen(active)}
      </div>

      {/* Bottom navigation */}
      <div
        style={{
          flexShrink: 0,
          background: "#1e293b",
          padding: "10px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          paddingBottom: "max(10px, env(safe-area-inset-bottom))",
        }}
      >
        {/* Prev button */}
        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          style={{
            background: currentIndex === 0 ? "#334155" : "#475569",
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            color: currentIndex === 0 ? "#64748b" : "#f1f5f9",
            fontSize: 11,
            fontFamily: "monospace",
            cursor: currentIndex === 0 ? "default" : "pointer",
            fontWeight: 600,
          }}
        >
          ← Anterior
        </button>

        {/* Dots */}
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {MOBILE_SCREENS.map((s) => (
            <div
              key={s.id}
              onClick={() => setActive(s.id)}
              style={{
                width: active === s.id ? 22 : 7,
                height: 7,
                borderRadius: 4,
                background: active === s.id ? "#f8fafc" : "#475569",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            />
          ))}
        </div>

        {/* Next button */}
        <button
          onClick={goNext}
          disabled={currentIndex === MOBILE_SCREENS.length - 1}
          style={{
            background: currentIndex === MOBILE_SCREENS.length - 1 ? "#334155" : "#475569",
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            color: currentIndex === MOBILE_SCREENS.length - 1 ? "#64748b" : "#f1f5f9",
            fontSize: 11,
            fontFamily: "monospace",
            cursor: currentIndex === MOBILE_SCREENS.length - 1 ? "default" : "pointer",
            fontWeight: 600,
          }}
        >
          Próxima →
        </button>
      </div>
    </div>
  );
}
