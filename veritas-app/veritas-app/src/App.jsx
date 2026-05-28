import { useState } from "react";
import MonitorApp from "./MonitorApp.jsx";
import GanaderiaApp from "./GanaderiaApp.jsx";
import DirectoryApp from "./DirectoryApp.jsx";
import TrackerApp from "./TrackerApp.jsx";

const PAGES = [
  {
    id: "monitor",
    label: "Monitor Global",
    icon: "🌍",
    desc: "Empresas globales con alertas y denuncias",
    color: "#22c55e",
    bg: "#052e16",
    component: MonitorApp,
  },
  {
    id: "ganaderia",
    label: "Ganadería Colombia",
    icon: "🐄",
    desc: "Registro nacional de fincas sostenibles",
    color: "#d4a96a",
    bg: "#1c0f00",
    component: GanaderiaApp,
  },
  {
    id: "directorio",
    label: "Directorio ESG",
    icon: "🏢",
    desc: "Comparador de empresas por políticas ESG",
    color: "#52b788",
    bg: "#0a2418",
    component: DirectoryApp,
  },
  {
    id: "tracker",
    label: "Rastreador ESG",
    icon: "📊",
    desc: "Evalúa métricas de sostenibilidad",
    color: "#4ade80",
    bg: "#052e16",
    component: TrackerApp,
  },
];

export default function App() {
  const [activePage, setActivePage] = useState(null);

  // Si hay una página activa, renderizarla con botón de regreso
  if (activePage) {
    const page = PAGES.find((p) => p.id === activePage);
    const PageComponent = page.component;
    return (
      <div style={{ position: "relative" }}>
        {/* Botón flotante de regreso */}
        <button
          onClick={() => setActivePage(null)}
          style={{
            position: "fixed",
            top: 16,
            left: 16,
            zIndex: 9999,
            background: "#0b1a12",
            border: `1px solid ${page.color}`,
            color: page.color,
            padding: "8px 16px",
            borderRadius: 10,
            cursor: "pointer",
            fontFamily: "system-ui, sans-serif",
            fontSize: 13,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 6,
            boxShadow: `0 4px 20px ${page.color}33`,
            backdropFilter: "blur(8px)",
          }}
        >
          ← Inicio
        </button>
        <PageComponent />
      </div>
    );
  }

  // Pantalla de inicio — menú principal
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #080f1a 0%, #0b1a12 50%, #080f1a 100%)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: "#f1f5f9",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🌿</div>
        <h1
          style={{
            margin: "0 0 8px 0",
            fontSize: 48,
            fontWeight: 800,
            color: "#fff",
            letterSpacing: 6,
            fontFamily: "Georgia, serif",
          }}
        >
          VERITAS
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: 17,
            color: "#22c55e",
            fontStyle: "italic",
            letterSpacing: 1,
          }}
        >
          Transparencia Socioambiental Real
        </p>
        <p
          style={{
            margin: "16px auto 0",
            fontSize: 14,
            color: "#475569",
            maxWidth: 480,
            lineHeight: 1.6,
          }}
        >
          Plataforma de auditoría independiente ESG para consumidores conscientes.
          Selecciona un módulo para comenzar.
        </p>
      </div>

      {/* Cards de navegación */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 20,
          maxWidth: 760,
          width: "100%",
        }}
      >
        {PAGES.map((page) => (
          <button
            key={page.id}
            onClick={() => setActivePage(page.id)}
            style={{
              background: page.bg,
              border: `1.5px solid ${page.color}44`,
              borderRadius: 20,
              padding: "28px 24px",
              cursor: "pointer",
              textAlign: "left",
              transition: "all 0.2s",
              boxShadow: "none",
              fontFamily: "inherit",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.border = `1.5px solid ${page.color}`;
              e.currentTarget.style.boxShadow = `0 8px 32px ${page.color}22`;
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.border = `1.5px solid ${page.color}44`;
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 12 }}>{page.icon}</div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: "#fff",
                marginBottom: 6,
              }}
            >
              {page.label}
            </div>
            <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.5 }}>
              {page.desc}
            </div>
            <div
              style={{
                marginTop: 16,
                fontSize: 12,
                color: page.color,
                fontWeight: 600,
                letterSpacing: 0.5,
              }}
            >
              Abrir módulo →
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: 56,
          fontSize: 11,
          color: "#1e3a2a",
          letterSpacing: 1,
          textAlign: "center",
        }}
      >
        VERITAS · Cuidado de la Casa Común · {new Date().getFullYear()}
        <br />
        Sofía Bonilla · María José Durán · Sebastián Garcés · Santiago Rocca
      </div>
    </div>
  );
}
