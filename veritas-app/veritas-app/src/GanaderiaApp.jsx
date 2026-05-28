import { useState } from "react";

// ── Paleta y tipografía ──────────────────────────────────────────────────────
const T = {
  bg: "#f5f0e8",
  bgCard: "#fffdf7",
  earth: "#5c3d1e",
  earthLight: "#8b5e3c",
  green: "#2d6a4f",
  greenLight: "#52b788",
  greenPale: "#d8f3dc",
  gold: "#c9942a",
  goldPale: "#fef3e2",
  sand: "#e8d5b0",
  sandDeep: "#c9b48a",
  text: "#2c1f0e",
  textMid: "#6b4f2a",
  textLight: "#9b7d5a",
  red: "#c1440e",
  redPale: "#fdeee8",
  blue: "#1d5980",
  bluePale: "#e3f0f8",
  border: "#ddd0b8",
};

// ── Datos de certificaciones ─────────────────────────────────────────────────
const SEALS = {
  rainforest: { id: "rainforest", label: "Rainforest Alliance", icon: "🐸", color: "#2d6a4f", bg: "#d8f3dc" },
  globalGap: { id: "globalGap", label: "GLOBALG.A.P.", icon: "🌐", color: "#1d5980", bg: "#e3f0f8" },
  ganaderiaSostenible: { id: "ganaderiaSostenible", label: "Ganadería Sostenible Colombia", icon: "🐄", color: "#5c3d1e", bg: "#f3e9d8" },
  carbono: { id: "carbono", label: "Carbono Neutro", icon: "🌿", color: "#2d6a4f", bg: "#d8f3dc" },
  bienestarAnimal: { id: "bienestarAnimal", label: "Bienestar Animal", icon: "🐮", color: "#c9942a", bg: "#fef3e2" },
  icontec: { id: "icontec", label: "ICONTEC NTC 5400", icon: "🏅", color: "#8b5e3c", bg: "#f3e9d8" },
  minAmbiente: { id: "minAmbiente", label: "MinAmbiente Aval", icon: "🇨🇴", color: "#c1440e", bg: "#fdeee8" },
};

const PRACTICES = [
  { id: "silvopastoril", label: "Silvopastoril", icon: "🌳", desc: "Integra árboles, pastos y ganado" },
  { id: "rotacion", label: "Rotación de Potreros", icon: "🔄", desc: "Manejo de pastoreo rotacional" },
  { id: "aguaSana", label: "Fuentes de Agua Sana", icon: "💧", desc: "Protección de ríos y humedales" },
  { id: "biogas", label: "Biogás", icon: "⚡", desc: "Aprovechamiento de residuos" },
  { id: "conservacion", label: "Conservación Bosque", icon: "🌲", desc: "Corredores y reservas naturales" },
  { id: "compostaje", label: "Compostaje", icon: "♻️", desc: "Gestión orgánica de residuos" },
  { id: "energiaSolar", label: "Energía Solar", icon: "☀️", desc: "Paneles solares en instalaciones" },
  { id: "sinAntibioticos", label: "Sin Antibióticos", icon: "💊", desc: "Libre de antibióticos preventivos" },
];

const DEPARTAMENTOS = ["Todos", "Antioquia", "Córdoba", "Meta", "Casanare", "Santander", "Boyacá", "Cundinamarca", "Magdalena", "Cesar", "Vichada"];

// ── Fincas de ejemplo ────────────────────────────────────────────────────────
const FINCAS_INIT = [
  {
    id: 1, nombre: "Hacienda La Esperanza", propietario: "Carlos Durán",
    departamento: "Antioquia", municipio: "Montería", hectareas: 850,
    cabezas: 420, tipo: "Doble propósito",
    estado: "certificada",
    sellos: ["rainforest", "ganaderiaSostenible", "bienestarAnimal", "minAmbiente"],
    practicas: ["silvopastoril", "rotacion", "aguaSana", "conservacion"],
    score: 91, lat: 6.35, lng: -75.55,
    descripcion: "Finca pionera en ganadería regenerativa en Antioquia. Más de 200 ha en regeneración de bosque nativo. Referente del proyecto Ganadería Colombiana Sostenible del Banco Mundial.",
    contacto: "haciendaesperanza@gmail.com",
    certificadoPor: "Ministerio de Ambiente y Desarrollo Sostenible",
    añoCertificacion: 2020,
  },
  {
    id: 2, nombre: "Rancho El Progreso", propietario: "María López",
    departamento: "Meta", municipio: "Villavicencio", hectareas: 1200,
    cabezas: 650, tipo: "Cría y levante",
    estado: "certificada",
    sellos: ["globalGap", "carbono", "ganaderiaSostenible", "icontec"],
    practicas: ["rotacion", "biogas", "compostaje", "energiaSolar", "aguaSana"],
    score: 87, lat: 4.14, lng: -73.63,
    descripcion: "Líder en biogás a partir de estiércol bovino. Genera el 70% de su energía internamente. Modelo de economía circular para el Llano colombiano.",
    contacto: "elprogreso.meta@agro.co",
    certificadoPor: "ICONTEC / Rainforest Alliance",
    añoCertificacion: 2019,
  },
  {
    id: 3, nombre: "Finca Los Laureles", propietario: "Familia Gutiérrez",
    departamento: "Córdoba", municipio: "Montería", hectareas: 430,
    cabezas: 210, tipo: "Leche",
    estado: "en_proceso",
    sellos: ["bienestarAnimal"],
    practicas: ["silvopastoril", "rotacion", "sinAntibioticos"],
    score: 63, lat: 8.76, lng: -75.88,
    descripcion: "En transición hacia ganadería sostenible. Han implementado silvopastoril en el 40% del predio y eliminado antibióticos preventivos. Buscando certificación Rainforest Alliance para 2025.",
    contacto: "gutierrez.loslaureles@gmail.com",
    certificadoPor: "En proceso — FEDEGAN",
    añoCertificacion: null,
  },
  {
    id: 4, nombre: "Hato San Bernardo", propietario: "Agropecuaria Orinoco S.A.",
    departamento: "Casanare", municipio: "Yopal", hectareas: 3200,
    cabezas: 1800, tipo: "Cría extensiva",
    estado: "sin_certificar",
    sellos: [],
    practicas: ["rotacion"],
    score: 22, lat: 5.35, lng: -72.39,
    descripcion: "Gran hato de los llanos orientales. Operación tradicional extensiva. Sin reporte ambiental ni políticas de sostenibilidad formales. Alta presión de deforestación reportada en colindancias.",
    contacto: "admin@orinoco-agro.com",
    certificadoPor: "Sin certificación",
    añoCertificacion: null,
  },
  {
    id: 5, nombre: "Granja Bosque Vivo", propietario: "Andrés Morales",
    departamento: "Boyacá", municipio: "Duitama", hectareas: 180,
    cabezas: 85, tipo: "Leche orgánica",
    estado: "certificada",
    sellos: ["rainforest", "carbono", "bienestarAnimal", "sinAntibioticosOfficial", "minAmbiente"],
    practicas: ["silvopastoril", "conservacion", "compostaje", "sinAntibioticos", "energiaSolar", "aguaSana"],
    score: 96, lat: 5.82, lng: -73.03,
    descripcion: "La finca más certificada de Boyacá. Producción 100% orgánica, carbono negativo verificado. Ganadora del Premio Nacional de Ganadería Sostenible 2023 del Ministerio de Ambiente.",
    contacto: "bosquevivo.boyaca@organico.co",
    certificadoPor: "MinAmbiente / Rainforest Alliance / ICONTEC",
    añoCertificacion: 2018,
  },
  {
    id: 6, nombre: "Hacienda La Palmera", propietario: "Jorge Rincón",
    departamento: "Santander", municipio: "Barrancabermeja", hectareas: 560,
    cabezas: 290, tipo: "Doble propósito",
    estado: "en_proceso",
    sellos: ["ganaderiaSostenible"],
    practicas: ["rotacion", "aguaSana", "biogas"],
    score: 54, lat: 7.06, lng: -73.85,
    descripcion: "Implementando el programa de Ganadería Colombiana Sostenible con apoyo de FEDEGAN. Plan de tres años para alcanzar certificación plena. Avances en manejo hídrico.",
    contacto: "lapalmera.sder@gmail.com",
    certificadoPor: "En proceso — GCS Colombia",
    añoCertificacion: null,
  },
  {
    id: 7, nombre: "El Retiro Verde", propietario: "Cooperativa Ganadera del Magdalena",
    departamento: "Magdalena", municipio: "Santa Marta", hectareas: 740,
    cabezas: 380, tipo: "Cría",
    estado: "sin_certificar",
    sellos: [],
    practicas: [],
    score: 12, lat: 11.24, lng: -74.2,
    descripcion: "Operación convencional sin prácticas sostenibles registradas. No cuenta con informes ambientales ni membresías en programas de ganadería sostenible.",
    contacto: "cooperativa.magdalena@agro.co",
    certificadoPor: "Sin certificación",
    añoCertificacion: null,
  },
  {
    id: 8, nombre: "Finca Aguas Claras", propietario: "Claudia Peña",
    departamento: "Cundinamarca", municipio: "Ubaté", hectareas: 95,
    cabezas: 60, tipo: "Leche",
    estado: "en_proceso",
    sellos: ["bienestarAnimal", "icontec"],
    practicas: ["silvopastoril", "sinAntibioticos", "compostaje", "aguaSana"],
    score: 72, lat: 5.31, lng: -73.82,
    descripcion: "Pequeña finca lechera modelo en la Sabana. Todas las vacas libres de antibióticos. Compostaje completo de residuos. En proceso de certificación carbono neutro.",
    contacto: "aguasclaras.ubate@gmail.com",
    certificadoPor: "ICONTEC — ampliación en trámite",
    añoCertificacion: 2022,
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
const STATUS_META = {
  certificada: { label: "Certificada", color: T.green, bg: T.greenPale, icon: "✦" },
  en_proceso: { label: "En Proceso", color: T.gold, bg: T.goldPale, icon: "◑" },
  sin_certificar: { label: "Sin Certificar", color: T.red, bg: T.redPale, icon: "○" },
};

const getScore = (s) => {
  if (s >= 80) return { label: "Excelente", color: T.green };
  if (s >= 60) return { label: "Bueno", color: "#3a9e6a" };
  if (s >= 40) return { label: "Regular", color: T.gold };
  return { label: "Crítico", color: T.red };
};

// ── SVG Mapa de Colombia (simplificado con puntos) ───────────────────────────
// Coordenadas normalizadas al viewBox 0 0 400 500
function latLngToXY(lat, lng) {
  // Colombia: lat 12.5 a -4.2 | lng -67 a -79
  const x = ((lng - (-79)) / ((-67) - (-79))) * 340 + 30;
  const y = ((12.5 - lat) / (12.5 - (-4.2))) * 420 + 30;
  return { x, y };
}

// Forma aproximada de Colombia en SVG path
const COLOMBIA_PATH = "M200,30 L230,35 L260,50 L280,70 L310,65 L340,80 L355,110 L360,140 L345,165 L370,185 L365,210 L340,225 L320,260 L310,290 L295,310 L300,340 L280,370 L260,400 L240,430 L210,460 L185,450 L165,420 L145,400 L130,370 L110,350 L90,320 L75,290 L60,260 L50,230 L45,200 L55,175 L70,155 L65,130 L80,110 L95,90 L110,70 L130,55 L155,40 L175,32 Z";

function MapaColombia({ fincas, onSelect, selectedId, filteredIds }) {
  const [hovered, setHovered] = useState(null);

  return (
    <svg viewBox="0 0 400 500" style={{ width: "100%", height: "100%" }}>
      <defs>
        <filter id="shadow">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000033" />
        </filter>
        <radialGradient id="mapGrad" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#c8dfc8" />
          <stop offset="100%" stopColor="#a8c8a0" />
        </radialGradient>
      </defs>

      {/* Fondo océano */}
      <rect width="400" height="500" fill="#dceef7" rx="12" />

      {/* Colombia */}
      <path d={COLOMBIA_PATH} fill="url(#mapGrad)" stroke="#7aab7a" strokeWidth="1.5" filter="url(#shadow)" />

      {/* Texto departamentos clave (decorativo) */}
      {[
        { label: "Antioquia", x: 130, y: 165 },
        { label: "Meta", x: 240, y: 290 },
        { label: "Casanare", x: 275, y: 230 },
        { label: "Córdoba", x: 100, y: 130 },
        { label: "Boyacá", x: 195, y: 210 },
      ].map(d => (
        <text key={d.label} x={d.x} y={d.y} fontSize="8" fill="#5a8a5a" textAnchor="middle" style={{ userSelect: "none", pointerEvents: "none" }}>
          {d.label}
        </text>
      ))}

      {/* Pins de fincas */}
      {fincas.map(f => {
        const { x, y } = latLngToXY(f.lat, f.lng);
        const st = STATUS_META[f.estado];
        const isFiltered = filteredIds.includes(f.id);
        const isSelected = selectedId === f.id;
        const isHovered = hovered === f.id;

        if (!isFiltered) return (
          <circle key={f.id} cx={x} cy={y} r={5} fill="#ccc" opacity={0.3} />
        );

        return (
          <g key={f.id}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect(f.id === selectedId ? null : f.id)}
            onMouseEnter={() => setHovered(f.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {(isSelected || isHovered) && (
              <circle cx={x} cy={y} r={16} fill={st.color} opacity={0.15} />
            )}
            {/* Pin shape */}
            <circle cx={x} cy={y} r={isSelected ? 11 : 8}
              fill={st.color} stroke="#fff" strokeWidth={isSelected ? 2.5 : 1.5}
              style={{ filter: isSelected ? `drop-shadow(0 0 6px ${st.color}88)` : "none", transition: "r 0.2s" }}
            />
            <text x={x} y={y + 4} textAnchor="middle" fontSize={isSelected ? "9" : "7"} fill="#fff" fontWeight="700"
              style={{ pointerEvents: "none", userSelect: "none" }}>
              {st.icon}
            </text>
            {/* Tooltip */}
            {isHovered && !isSelected && (
              <g>
                <rect x={x - 55} y={y - 34} width={110} height={20} rx={5} fill="#2c1f0e" opacity={0.9} />
                <text x={x} y={y - 20} textAnchor="middle" fontSize="8.5" fill="#fff" style={{ pointerEvents: "none" }}>
                  {f.nombre.length > 18 ? f.nombre.slice(0, 18) + "…" : f.nombre}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ── Tarjeta de finca ─────────────────────────────────────────────────────────
function FincaCard({ finca, isSelected, onClick }) {
  const st = STATUS_META[finca.estado];
  const sc = getScore(finca.score);
  return (
    <div
      onClick={onClick}
      style={{
        background: isSelected ? "#fffdf7" : "#faf6ee",
        border: `1.5px solid ${isSelected ? st.color : T.border}`,
        borderRadius: "14px",
        padding: "16px",
        cursor: "pointer",
        transition: "all 0.2s",
        boxShadow: isSelected ? `0 4px 20px ${st.color}22` : "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "13px", fontWeight: "700", color: T.earth, lineHeight: 1.3 }}>{finca.nombre}</div>
          <div style={{ fontSize: "11px", color: T.textLight, marginTop: "2px" }}>📍 {finca.municipio}, {finca.departamento}</div>
        </div>
        <div style={{
          fontSize: "10px", padding: "3px 9px", borderRadius: "20px",
          background: st.bg, color: st.color, fontWeight: "700",
          whiteSpace: "nowrap", marginLeft: "8px",
        }}>{st.icon} {st.label}</div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
          {finca.sellos.slice(0, 3).map(s => (
            <span key={s} title={SEALS[s]?.label || s}
              style={{ fontSize: "14px" }}>{SEALS[s]?.icon || "🏅"}</span>
          ))}
          {finca.sellos.length > 3 && (
            <span style={{ fontSize: "10px", color: T.textLight }}>+{finca.sellos.length - 3}</span>
          )}
          {finca.sellos.length === 0 && (
            <span style={{ fontSize: "10px", color: T.textLight, fontStyle: "italic" }}>Sin sellos</span>
          )}
        </div>
        <div style={{ textAlign: "right" }}>
          <span style={{ fontSize: "18px", fontWeight: "700", color: sc.color }}>{finca.score}</span>
          <span style={{ fontSize: "10px", color: T.textLight }}>/100</span>
        </div>
      </div>

      {/* Mini barra */}
      <div style={{ height: 4, background: T.sand, borderRadius: 2, marginTop: "8px", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${finca.score}%`, background: sc.color, borderRadius: 2, transition: "width 0.5s" }} />
      </div>
    </div>
  );
}

// ── Panel de detalle ─────────────────────────────────────────────────────────
function FincaDetail({ finca, onClose }) {
  const st = STATUS_META[finca.estado];
  const sc = getScore(finca.score);

  return (
    <div style={{
      background: T.bgCard, borderRadius: "20px",
      border: `2px solid ${st.color}44`,
      padding: "28px", position: "relative",
      boxShadow: `0 8px 40px ${st.color}18`,
    }}>
      <button onClick={onClose} style={{
        position: "absolute", top: 16, right: 16,
        background: T.sand, border: "none", width: 28, height: 28,
        borderRadius: "50%", cursor: "pointer", fontSize: "14px", color: T.earthLight,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>✕</button>

      {/* Header */}
      <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", marginBottom: "20px" }}>
        <div style={{
          width: 56, height: 56, borderRadius: "16px",
          background: `${st.color}18`, flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px",
        }}>🐄</div>
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: "0 0 4px 0", fontSize: "18px", color: T.earth, fontWeight: "700" }}>{finca.nombre}</h2>
          <div style={{ fontSize: "12px", color: T.textLight }}>👤 {finca.propietario} · 📍 {finca.municipio}, {finca.departamento}</div>
          <div style={{ display: "flex", gap: "8px", marginTop: "8px", flexWrap: "wrap" }}>
            <span style={{
              fontSize: "11px", padding: "3px 10px", borderRadius: "20px",
              background: st.bg, color: st.color, fontWeight: "700",
            }}>{st.icon} {st.label}</span>
            <span style={{ fontSize: "11px", padding: "3px 10px", borderRadius: "20px", background: T.goldPale, color: T.gold }}>
              🐄 {finca.cabezas} cabezas
            </span>
            <span style={{ fontSize: "11px", padding: "3px 10px", borderRadius: "20px", background: T.sand, color: T.earthLight }}>
              🌾 {finca.hectareas} ha · {finca.tipo}
            </span>
          </div>
        </div>
        <div style={{ textAlign: "center", flexShrink: 0 }}>
          <div style={{ fontSize: "36px", fontWeight: "700", color: sc.color, lineHeight: 1 }}>{finca.score}</div>
          <div style={{ fontSize: "10px", color: T.textLight }}>ESG Score</div>
          <div style={{ fontSize: "11px", color: sc.color, fontWeight: "600" }}>{sc.label}</div>
        </div>
      </div>

      {/* Descripción */}
      <p style={{ fontSize: "13px", color: T.textMid, lineHeight: "1.7", margin: "0 0 20px 0", fontStyle: "italic" }}>
        "{finca.descripcion}"
      </p>

      {/* Certificación */}
      <div style={{
        background: st.bg, border: `1px solid ${st.color}33`,
        borderRadius: "10px", padding: "12px 16px", marginBottom: "20px",
        display: "flex", alignItems: "center", gap: "10px",
      }}>
        <span style={{ fontSize: "20px" }}>🏛️</span>
        <div>
          <div style={{ fontSize: "11px", color: T.textLight, textTransform: "uppercase", letterSpacing: "1px" }}>Certificado por</div>
          <div style={{ fontSize: "13px", fontWeight: "600", color: st.color }}>{finca.certificadoPor}</div>
          {finca.añoCertificacion && (
            <div style={{ fontSize: "11px", color: T.textLight }}>Desde {finca.añoCertificacion}</div>
          )}
        </div>
      </div>

      {/* Sellos */}
      {finca.sellos.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "11px", color: T.textLight, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "10px" }}>
            Sellos & Certificaciones
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {finca.sellos.map(s => {
              const seal = SEALS[s];
              if (!seal) return null;
              return (
                <div key={s} style={{
                  background: seal.bg, border: `1px solid ${seal.color}33`,
                  borderRadius: "10px", padding: "8px 12px",
                  display: "flex", alignItems: "center", gap: "6px",
                }}>
                  <span style={{ fontSize: "16px" }}>{seal.icon}</span>
                  <span style={{ fontSize: "11px", fontWeight: "600", color: seal.color }}>{seal.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Prácticas */}
      {finca.practicas.length > 0 && (
        <div style={{ marginBottom: "16px" }}>
          <div style={{ fontSize: "11px", color: T.textLight, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "10px" }}>
            Prácticas Ambientales
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {finca.practicas.map(pid => {
              const p = PRACTICES.find(x => x.id === pid);
              if (!p) return null;
              return (
                <div key={pid} style={{
                  background: T.greenPale, border: `1px solid ${T.greenLight}44`,
                  borderRadius: "10px", padding: "10px 12px",
                  display: "flex", alignItems: "center", gap: "8px",
                }}>
                  <span style={{ fontSize: "16px" }}>{p.icon}</span>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: T.green }}>{p.label}</div>
                    <div style={{ fontSize: "10px", color: T.textLight }}>{p.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Contacto */}
      <div style={{ fontSize: "12px", color: T.textLight, borderTop: `1px solid ${T.border}`, paddingTop: "12px", marginTop: "4px" }}>
        ✉️ {finca.contacto}
      </div>
    </div>
  );
}

// ── App principal ────────────────────────────────────────────────────────────
export default function GanaderiaApp() {
  const [fincas] = useState(FINCAS_INIT);
  const [selectedId, setSelectedId] = useState(null);
  const [filterDepto, setFilterDepto] = useState("Todos");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [search, setSearch] = useState("");
  const [activeView, setActiveView] = useState("mapa"); // mapa | lista

  const filtered = fincas
    .filter(f => filterDepto === "Todos" || f.departamento === filterDepto)
    .filter(f => filterEstado === "todos" || f.estado === filterEstado)
    .filter(f =>
      f.nombre.toLowerCase().includes(search.toLowerCase()) ||
      f.municipio.toLowerCase().includes(search.toLowerCase()) ||
      f.departamento.toLowerCase().includes(search.toLowerCase())
    );

  const filteredIds = filtered.map(f => f.id);
  const selected = fincas.find(f => f.id === selectedId);

  const counts = {
    certificada: fincas.filter(f => f.estado === "certificada").length,
    en_proceso: fincas.filter(f => f.estado === "en_proceso").length,
    sin_certificar: fincas.filter(f => f.estado === "sin_certificar").length,
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: T.bg,
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
      color: T.text,
    }}>
      {/* ── Header ── */}
      <div style={{
        background: T.earth,
        padding: "0 32px",
        display: "flex", alignItems: "stretch",
        boxShadow: "0 4px 20px #00000033",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "16px",
          padding: "18px 0",
          borderRight: "1px solid rgba(255,255,255,0.15)",
          paddingRight: "24px", marginRight: "24px",
        }}>
          <div style={{ fontSize: "32px" }}>🐄</div>
          <div>
            <div style={{ fontSize: "9px", letterSpacing: "3px", color: T.sandDeep, textTransform: "uppercase" }}>
              Ministerio de Ambiente · Colombia
            </div>
            <div style={{ fontSize: "17px", fontWeight: "700", color: "#fff", lineHeight: 1.2 }}>
              Registro Nacional de<br />Ganadería Sostenible
            </div>
          </div>
        </div>

        {/* Stats en header */}
        <div style={{ display: "flex", gap: "0px", flex: 1 }}>
          {[
            { label: "Certificadas", val: counts.certificada, color: T.greenLight, icon: "✦" },
            { label: "En Proceso", val: counts.en_proceso, color: "#f4a261", icon: "◑" },
            { label: "Sin Certificar", val: counts.sin_certificar, color: "#e07070", icon: "○" },
            { label: "Total Registradas", val: fincas.length, color: T.sandDeep, icon: "🗂" },
          ].map((s, i) => (
            <div key={i} style={{
              padding: "18px 24px",
              borderRight: "1px solid rgba(255,255,255,0.08)",
              display: "flex", flexDirection: "column", justifyContent: "center",
            }}>
              <div style={{ fontSize: "22px", fontWeight: "700", color: s.color }}>{s.icon} {s.val}</div>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.5px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Insignia */}
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          marginLeft: "auto", paddingLeft: "24px",
          borderLeft: "1px solid rgba(255,255,255,0.15)",
        }}>
          <div style={{
            background: "linear-gradient(135deg, #c9a227, #8b6914)",
            borderRadius: "12px", padding: "8px 16px",
            fontSize: "11px", fontWeight: "700", color: "#fff",
            letterSpacing: "0.5px",
          }}>🇨🇴 Sello Oficial GCS</div>
        </div>
      </div>

      {/* ── Filtros ── */}
      <div style={{
        background: T.bgCard,
        borderBottom: `1px solid ${T.border}`,
        padding: "14px 32px",
        display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap",
      }}>
        <input
          placeholder="🔍 Buscar finca, municipio o departamento..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            background: T.bg, border: `1px solid ${T.border}`,
            color: T.text, padding: "8px 14px", borderRadius: "8px",
            fontFamily: "inherit", fontSize: "13px", outline: "none", width: "270px",
          }}
        />

        <select value={filterDepto} onChange={e => setFilterDepto(e.target.value)}
          style={{
            background: T.bg, border: `1px solid ${T.border}`, color: T.textMid,
            padding: "8px 14px", borderRadius: "8px", fontFamily: "inherit", fontSize: "13px", cursor: "pointer",
          }}>
          {DEPARTAMENTOS.map(d => <option key={d}>{d}</option>)}
        </select>

        <div style={{ display: "flex", gap: "6px" }}>
          {[
            { val: "todos", label: "Todas" },
            { val: "certificada", label: "✦ Certificadas" },
            { val: "en_proceso", label: "◑ En Proceso" },
            { val: "sin_certificar", label: "○ Sin Certificar" },
          ].map(f => (
            <button key={f.val} onClick={() => setFilterEstado(f.val)} style={{
              background: filterEstado === f.val ? T.earth : T.bg,
              border: `1px solid ${filterEstado === f.val ? T.earth : T.border}`,
              color: filterEstado === f.val ? "#fff" : T.textMid,
              padding: "8px 14px", borderRadius: "8px", cursor: "pointer",
              fontFamily: "inherit", fontSize: "12px", transition: "all 0.2s",
            }}>{f.label}</button>
          ))}
        </div>

        <div style={{ marginLeft: "auto", display: "flex", gap: "6px" }}>
          {["mapa", "lista"].map(v => (
            <button key={v} onClick={() => setActiveView(v)} style={{
              background: activeView === v ? T.green : T.bg,
              border: `1px solid ${activeView === v ? T.green : T.border}`,
              color: activeView === v ? "#fff" : T.textMid,
              padding: "8px 16px", borderRadius: "8px", cursor: "pointer",
              fontFamily: "inherit", fontSize: "12px", textTransform: "capitalize",
            }}>{v === "mapa" ? "🗺 Mapa" : "☰ Lista"}</button>
          ))}
        </div>

        <span style={{ fontSize: "11px", color: T.textLight }}>{filtered.length} finca{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      {/* ── Leyenda rápida ── */}
      <div style={{
        background: T.sand + "88",
        borderBottom: `1px solid ${T.border}`,
        padding: "8px 32px",
        display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap",
      }}>
        <span style={{ fontSize: "10px", color: T.textLight, letterSpacing: "1px", textTransform: "uppercase" }}>Leyenda:</span>
        {Object.entries(STATUS_META).map(([k, s]) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color }} />
            <span style={{ fontSize: "11px", color: T.textMid }}>{s.label}</span>
          </div>
        ))}
        <span style={{ fontSize: "10px", color: T.textLight, marginLeft: "16px" }}>Sellos:</span>
        {Object.values(SEALS).slice(0, 4).map(s => (
          <span key={s.id} style={{ fontSize: "11px", color: T.textMid }}>{s.icon} {s.label}</span>
        ))}
      </div>

      {/* ── Contenido principal ── */}
      <div style={{ padding: "24px 32px", display: "grid", gridTemplateColumns: activeView === "mapa" ? "380px 1fr" : "1fr", gap: "24px", maxWidth: "1400px", margin: "0 auto" }}>

        {/* Sidebar de lista */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {activeView === "mapa" && (
            <div style={{ fontSize: "11px", color: T.textLight, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>
              Fincas registradas ({filtered.length})
            </div>
          )}

          {(activeView === "lista"
            ? filtered
            : filtered
          ).map(f => (
            <FincaCard
              key={f.id}
              finca={f}
              isSelected={selectedId === f.id}
              onClick={() => setSelectedId(selectedId === f.id ? null : f.id)}
            />
          ))}

          {filtered.length === 0 && (
            <div style={{ padding: "40px", textAlign: "center", color: T.textLight, fontSize: "14px" }}>
              No se encontraron fincas con estos filtros.
            </div>
          )}
        </div>

        {/* Mapa + detalle */}
        {activeView === "mapa" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Mapa */}
            <div style={{
              background: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: "20px",
              overflow: "hidden",
              height: selected ? "280px" : "480px",
              transition: "height 0.4s ease",
              padding: "8px",
            }}>
              <MapaColombia
                fincas={fincas}
                onSelect={setSelectedId}
                selectedId={selectedId}
                filteredIds={filteredIds}
              />
            </div>

            {/* Panel de detalle */}
            {selected && (
              <FincaDetail finca={selected} onClose={() => setSelectedId(null)} />
            )}

            {!selected && (
              <div style={{
                background: T.bgCard, border: `1px dashed ${T.border}`,
                borderRadius: "16px", padding: "32px",
                textAlign: "center", color: T.textLight, fontSize: "14px",
              }}>
                Selecciona una finca en el mapa o en la lista para ver su detalle
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        background: T.earth, color: "rgba(255,255,255,0.4)",
        padding: "20px 32px", textAlign: "center", fontSize: "11px", letterSpacing: "1px",
        marginTop: "16px",
      }}>
        Registro Nacional de Ganadería Sostenible · Ministerio de Ambiente y Desarrollo Sostenible · Colombia · {new Date().getFullYear()}
      </div>
    </div>
  );
}
