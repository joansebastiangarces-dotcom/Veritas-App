import { useState } from "react";

// ── Paleta ───────────────────────────────────────────────────────────────────
const C = {
  bg: "#0b0f1a", card: "#111827", cardHover: "#151e2f",
  border: "#1f2d45", borderLight: "#2a3d5a",
  green: "#22c55e", greenDim: "#16a34a", greenBg: "#052e16",
  yellow: "#eab308", yellowBg: "#1c1700",
  red: "#ef4444", redBg: "#2d0a0a",
  blue: "#3b82f6", blueBg: "#0c1a3a",
  purple: "#a855f7", purpleBg: "#1a0a2e",
  text: "#f1f5f9", textMid: "#94a3b8", textDim: "#475569",
  gold: "#f59e0b",
};

// ── Tipos de empresa ─────────────────────────────────────────────────────────
const TIPOS = ["Todos", "Moda y Lujo", "Tecnología", "Cosméticos", "Alimentos", "Ganadería", "Energía", "Retail", "Automotriz"];

// ── Estados ESG ──────────────────────────────────────────────────────────────
const STATUS = {
  lider:     { label: "Líder ESG",       color: C.green,  bg: C.greenBg,  icon: "✦" },
  bueno:     { label: "Buenas Prácticas",color: "#4ade80",bg: "#052e16",  icon: "▲" },
  proceso:   { label: "En Proceso",      color: C.yellow, bg: C.yellowBg, icon: "◑" },
  critico:   { label: "Crítico",         color: C.red,    bg: C.redBg,    icon: "○" },
};

// ── Tipos de alerta ──────────────────────────────────────────────────────────
const ALERT_TYPES = {
  denuncia:     { label: "Denuncia",          color: C.red,    icon: "🚨" },
  investigacion:{ label: "Bajo Investigación",color: C.yellow, icon: "🔍" },
  greenwashing: { label: "Greenwashing",      color: C.purple, icon: "🎭" },
  laboral:      { label: "Violación Laboral", color: "#f97316",icon: "⚠️" },
  ambiental:    { label: "Daño Ambiental",    color: "#ef4444", icon: "🌫️" },
  positiva:     { label: "Reconocimiento",    color: C.green,  icon: "🏆" },
};

// ── BASE DE DATOS CON INFO REAL ──────────────────────────────────────────────
const EMPRESAS_INIT = [
  // ── LÍDERES ──────────────────────────────────────────────────────────────
  {
    id: 1, nombre: "Patagonia", sector: "Moda y Lujo", pais: "EE.UU.", fundada: 1973,
    logo: "🏔️", estado: "lider", scoreTotal: 88,
    scores: { ambiente: 90, social: 92, gobernanza: 82 },
    certificaciones: ["B Corp", "GRS (Global Recycled Standard)", "Regenerative Organic", "Fair Trade", "1% for the Planet"],
    practicas: ["98% de ganancias al colectivo medioambiental Holdfast", "Programa Worn Wear de ropa usada", "137,000 prendas recicladas en 2025", "80% materiales sintéticos reciclados", "Meta carbono neto 2040"],
    alertas: [
      { tipo: "investigacion", titulo: "Emisiones GEI en aumento", desc: "A pesar de metas de carbono neto, las emisiones GHG aumentaron un 2% en FY25 vs FY24 y un 25% vs línea base 2017. La empresa atribuye esto a cambios en mix de productos.", fecha: "2025", fuente: "Patagonia Impact Report 2025" },
      { tipo: "positiva", titulo: "Mejor percepción de sostenibilidad en EE.UU.", desc: "Patagonia lidera el índice de percepción de sostenibilidad de Brand Finance en el mercado estadounidense para 2026.", fecha: "2026", fuente: "Brand Finance Sustainability Index" },
    ],
    descripcion: "Referente mundial en sostenibilidad corporativa. En 2022 transfirió la propiedad de la empresa a un colectivo ambiental que recibe el 98% de las ganancias.",
    website: "patagonia.com",
    reporteESG: true,
  },
  {
    id: 2, nombre: "IKEA", sector: "Retail", pais: "Suecia", fundada: 1943,
    logo: "🪑", estado: "lider", scoreTotal: 82,
    scores: { ambiente: 85, social: 78, gobernanza: 83 },
    certificaciones: ["FSC (Madera)", "Better Cotton Initiative", "Rainforest Alliance", "ISO 14001"],
    practicas: ["100% energía renovable en operaciones propias", "Meta economía circular para 2030", "Madera 100% sostenible o reciclada", "Paneles solares en 90%+ tiendas"],
    alertas: [
      { tipo: "positiva", titulo: "Top 3 percepción de sostenibilidad global", desc: "IKEA aparece entre las 3 marcas con mejor percepción de sostenibilidad a nivel mundial según Brand Finance 2026, junto a Tesla y Patagonia.", fecha: "2026", fuente: "Brand Finance" },
    ],
    descripcion: "Líder en sostenibilidad en retail global. Comprometida con economía circular y materiales responsables. Presencia masiva con alto impacto positivo medible.",
    website: "ikea.com", reporteESG: true,
  },
  // ── BUENOS ───────────────────────────────────────────────────────────────
  {
    id: 3, nombre: "Dove / Unilever", sector: "Cosméticos", pais: "Reino Unido", fundada: 1957,
    logo: "🕊️", estado: "bueno", scoreTotal: 68,
    scores: { ambiente: 70, social: 72, gobernanza: 62 },
    certificaciones: ["RSPO (Aceite de Palma Sostenible)", "Rainforest Alliance", "ISO 14001", "Leaping Bunny (sin pruebas animales)"],
    practicas: ["Compromiso palma de aceite sostenible", "Envases 100% reciclables para 2025", "Reducción 50% uso de plástico virgen", "Plan 'Unilever Compass' ESG"],
    alertas: [
      { tipo: "greenwashing", titulo: "Demanda por publicidad engañosa ambiental", desc: "La Autoridad de Competencia y Mercados del Reino Unido investigó a Unilever por afirmaciones medioambientales vagas y sin verificación independiente en varias de sus marcas.", fecha: "2023", fuente: "UK CMA Investigation" },
      { tipo: "ambiental", titulo: "Controversia aceite de palma", desc: "Activistas y ONGs documentaron que proveedores de aceite de palma de Unilever han estado vinculados a deforestación en Indonesia y Malasia, pese a compromisos de sostenibilidad.", fecha: "2023", fuente: "Rainforest Action Network" },
    ],
    descripcion: "Unilever, matriz de Dove, tiene uno de los programas ESG más completos del sector de consumo. Sin embargo, enfrenta críticas por brechas entre compromisos y cadena de suministro real.",
    website: "dove.com", reporteESG: true,
  },
  {
    id: 4, nombre: "Apple Inc.", sector: "Tecnología", pais: "EE.UU.", fundada: 1976,
    logo: "🍎", estado: "bueno", scoreTotal: 72,
    scores: { ambiente: 84, social: 64, gobernanza: 68 },
    certificaciones: ["ISO 14001", "Carbono Neutral (operaciones propias)", "Responsible Business Alliance (RBA)"],
    practicas: ["100% energía renovable en operaciones propias desde 2018", "Programa de reciclaje Daisy para iPhones", "Meta carbono neutro toda cadena para 2030", "Reporte anual de responsabilidad medioambiental"],
    alertas: [
      { tipo: "laboral", titulo: "Condiciones en cadena de suministro Foxconn", desc: "Investigaciones periodísticas documentaron condiciones laborales deficientes, horas extra excesivas y restricciones a trabajadores en fábricas proveedoras en China, pese a auditorías de Apple.", fecha: "2024", fuente: "The Guardian / China Labor Watch" },
      { tipo: "investigacion", titulo: "Minerales de conflicto en baterías", desc: "ONG documentaron extracción de cobalto con trabajo infantil en República Democrática del Congo en la cadena de suministro de baterías de Apple y otras tech. Apple comprometió auditorías más estrictas.", fecha: "2023", fuente: "Amnesty International" },
    ],
    descripcion: "Referente en descarbonización de operaciones propias. Sus objetivos climáticos son sólidos, pero enfrenta críticas persistentes sobre condiciones laborales en su extensa cadena de suministro.",
    website: "apple.com", reporteESG: true,
  },
  // ── EN PROCESO ────────────────────────────────────────────────────────────
  {
    id: 5, nombre: "Christian Dior (LVMH)", sector: "Moda y Lujo", pais: "Francia", fundada: 1946,
    logo: "👗", estado: "proceso", scoreTotal: 48,
    scores: { ambiente: 62, social: 38, gobernanza: 44 },
    certificaciones: ["LWG (Leather Working Group) — 97% cueros 2024", "SBTi (Science Based Targets)", "LEED (nuevas boutiques)"],
    practicas: ["82% energía renovable en instalaciones 2024", "76% algodón orgánico o reciclado", "79% viscosa certificada FSC", "71% lana orgánica o RWS", "Plan Dream in Green / LVMH LIFE360"],
    alertas: [
      { tipo: "laboral", titulo: "Escándalo cadena de suministro Italia 2024", desc: "Investigación reveló que subcontratistas en Italia producían bolsos Dior a €53 que se vendían a €2,600. Trabajadores en condiciones de explotación, con jornadas extenuantes y salarios muy bajos.", fecha: "2024", fuente: "Reuters / La Repubblica" },
      { tipo: "greenwashing", titulo: "Certificación de sostenibilidad caducada en web", desc: "Dior mantuvo en su web el sello Butterfly Mark de Positive Luxury más de un año después de que la certificación fue terminada en junio 2023, violando requisitos de la UK Modern Slavery Act.", fecha: "2024", fuente: "Reuters / Seneca ESG" },
      { tipo: "investigacion", titulo: "Investigación italiana por ESG engañoso", desc: "La autoridad italiana de competencia investigó a Dior y Armani por posible malrepresentación de sus compromisos de responsabilidad social frente a consumidores e inversores.", fecha: "2024", fuente: "AGCM Italy" },
    ],
    descripcion: "Hace avances medioambientales reales (energía renovable, materiales certificados), pero escándalos laborales en su cadena de suministro y uso de certificaciones caducadas dañaron su credibilidad ESG en 2024.",
    website: "dior.com", reporteESG: true,
  },
  {
    id: 6, nombre: "Tesla", sector: "Automotriz", pais: "EE.UU.", fundada: 2003,
    logo: "⚡", estado: "proceso", scoreTotal: 52,
    scores: { ambiente: 80, social: 38, gobernanza: 38 },
    certificaciones: ["Vehículos Eléctricos (producto)", "Paneles Solares Powerwall"],
    practicas: ["Líder global en adopción de vehículos eléctricos", "Almacenamiento energético a gran escala", "Supercharger con energía solar"],
    alertas: [
      { tipo: "laboral", titulo: "Conflictos sindicales en fábricas", desc: "Trabajadores de plantas en EE.UU. denunciaron condiciones laborales, discriminación racial y represalias por intentos de sindicalización. La NLRB investigó múltiples casos.", fecha: "2024", fuente: "NLRB / Bloomberg" },
      { tipo: "investigacion", titulo: "Caída en índice de sostenibilidad por Elon Musk", desc: "Tesla perdió USD 7.7 mil millones en valor de marca vinculado a sostenibilidad entre 2024 y 2026. Controversias de Musk dañaron percepción ESG en EE.UU., Europa y Canadá.", fecha: "2026", fuente: "Brand Finance Sustainability Index" },
      { tipo: "ambiental", titulo: "Impacto extracción litio en cadena de baterías", desc: "ONG ambientalistas señalaron impactos de extracción de litio en Chile y Argentina (Triángulo del Litio), incluyendo afectación a comunidades indígenas y fuentes de agua.", fecha: "2023", fuente: "Amnesty International / Business & Human Rights" },
    ],
    descripcion: "Su producto es la mayor contribución ambiental: acelerar la transición a vehículos eléctricos. Sin embargo, su puntuación ESG se ve dañada por gobernanza débil y problemas laborales internos.",
    website: "tesla.com", reporteESG: true,
  },
  // ── CRÍTICOS ──────────────────────────────────────────────────────────────
  {
    id: 7, nombre: "Nike", sector: "Moda y Lujo", pais: "EE.UU.", fundada: 1964,
    logo: "👟", estado: "proceso", scoreTotal: 55,
    scores: { ambiente: 60, social: 50, gobernanza: 55 },
    certificaciones: ["Better Cotton Initiative", "Leather Working Group", "Bluesign (materiales)"],
    practicas: ["Meta 70% materiales reciclados para 2025", "Línea Move to Zero (cero residuos)", "Programa Nike Refurbished (zapatillas reacondicionadas)"],
    alertas: [
      { tipo: "laboral", titulo: "Trabajadores en Vietnam y Bangladesh", desc: "Auditorías independientes documentaron horas extras forzadas, salarios por debajo del costo de vida y restricciones a sindicatos en fábricas proveedoras en Asia.", fecha: "2023", fuente: "Worker Rights Consortium" },
      { tipo: "greenwashing", titulo: "Campaña Move to Zero cuestionada", desc: "La organización neerlandesa Reclame Fossielvrij ganó un caso contra Nike por publicidad engañosa: afirmaciones medioambientales sin evidencia suficiente de impacto real.", fecha: "2023", fuente: "Dutch Advertising Authority" },
    ],
    descripcion: "Nike tiene programas medioambientales de alcance real, pero sus compromisos de cadena de suministro social siguen siendo insuficientes respecto a sus propias políticas publicadas.",
    website: "nike.com", reporteESG: true,
  },
  {
    id: 8, nombre: "Shein", sector: "Moda y Lujo", pais: "China", fundada: 2008,
    logo: "🛍️", estado: "critico", scoreTotal: 12,
    scores: { ambiente: 8, social: 10, gobernanza: 18 },
    certificaciones: [],
    practicas: [],
    alertas: [
      { tipo: "laboral", titulo: "Trabajadores pagados 3 centavos por prenda", desc: "Investigación de Channel 4 UK encontró trabajadores en Guangzhou pagados tan solo USD 0.03 por prenda, trabajando 18 horas diarias sin días de descanso.", fecha: "2023", fuente: "Channel 4 Dispatches UK" },
      { tipo: "ambiental", titulo: "Huella de carbono extrema — moda ultra rápida", desc: "Shein lanza 6,000+ diseños nuevos al día. Investigaciones calculan que su modelo genera una huella de carbono masiva, con prendas diseñadas para ser usadas pocas veces.", fecha: "2024", fuente: "Earth.org / Reuters" },
      { tipo: "denuncia", titulo: "Investigación por violación de derechos de autor", desc: "Más de 50 marcas y diseñadores independientes presentaron demandas por copia masiva de diseños sin compensación.", fecha: "2024", fuente: "Fashion Law Journal" },
      { tipo: "greenwashing", titulo: "Programa 'evoluSHEIN' catalogado como engañoso", desc: "Su programa de supuesta moda sostenible fue catalogado como greenwashing por investigadores al representar menos del 1% de su producción.", fecha: "2023", fuente: "Remake / Good On You" },
    ],
    descripcion: "La empresa de moda ultra rápida más grande del mundo. Sin reporte ESG, sin certificaciones verificables, y con múltiples investigaciones activas en UK, UE y EE.UU. por condiciones laborales y daño ambiental.",
    website: "shein.com", reporteESG: false,
  },
  {
    id: 9, nombre: "Amazon", sector: "Retail", pais: "EE.UU.", fundada: 1994,
    logo: "📦", estado: "proceso", scoreTotal: 50,
    scores: { ambiente: 58, social: 42, gobernanza: 50 },
    certificaciones: ["Signatory Climate Pledge", "ISO 14001 (almacenes seleccionados)"],
    practicas: ["The Climate Pledge: carbono neto 2040", "100,000 camionetas eléctricas Rivian", "Inversión en energía renovable (mayor comprador corporativo mundial)"],
    alertas: [
      { tipo: "laboral", titulo: "Condiciones en centros de distribución", desc: "Trabajadores y sindicatos documentaron tasas de lesiones superiores al promedio industrial, cuotas de productividad extremas y vigilancia continua en bodegas.", fecha: "2024", fuente: "Strategic Organizing Center / The Guardian" },
      { tipo: "ambiental", titulo: "Destrucción masiva de productos no vendidos", desc: "Investigaciones encontraron que Amazon destruye millones de productos nuevos no vendidos anualmente, incluyendo electrónicos y ropa, pese a compromisos de economía circular.", fecha: "2023", fuente: "ITV News UK / Le Monde" },
    ],
    descripcion: "Amazon es el mayor comprador corporativo de energía renovable del mundo, con compromisos climáticos sólidos. Sus puntos críticos son condiciones laborales y gestión de residuos en su operación masiva.",
    website: "amazon.com", reporteESG: true,
  },
  // ── GANADERÍA COLOMBIA ────────────────────────────────────────────────────
  {
    id: 10, nombre: "AGROSAVIA / CI Turipaná", sector: "Ganadería", pais: "Colombia", fundada: 1993,
    logo: "🐄", estado: "lider", scoreTotal: 90,
    scores: { ambiente: 92, social: 88, gobernanza: 90 },
    certificaciones: ["Sello Ambiental Colombiano SAC (NTC 6550)", "ICONTEC Ganadería Sostenible", "MinAmbiente Aval"],
    practicas: ["Sistemas silvopastoriles", "Ganadería carbono neutral verificada", "Exportación de carne bovina sostenible", "Referente nacional en buenas prácticas ganaderas"],
    alertas: [
      { tipo: "positiva", titulo: "Primera certificación SAC ganadería Colombia", desc: "En Agroexpo 2023, AGROSAVIA recibió el Sello Ambiental Colombiano, siendo uno de los 10 primeros predios en el país en obtenerlo bajo la norma NTC 6550.", fecha: "2023", fuente: "Portafolio / MinAmbiente" },
    ],
    descripcion: "Centro de investigación agropecuaria colombiana referente en ganadería sostenible. Uno de los primeros predios en Colombia en recibir el Sello Ambiental Colombiano para ganadería.",
    website: "agrosavia.co", reporteESG: true,
  },
  {
    id: 11, nombre: "Hacienda San Antonio (Agrolonja)", sector: "Ganadería", pais: "Colombia", fundada: 1980,
    logo: "🌿", estado: "lider", scoreTotal: 85,
    scores: { ambiente: 88, social: 82, gobernanza: 85 },
    certificaciones: ["Rainforest Alliance — Primera finca ganadera Colombia", "Sello Ambiental Colombiano SAC"],
    practicas: ["Control total del ciclo bovino (cría, levante, ceba)", "Auditoría completa de predio por NaturaCert", "Reducción de deforestación verificada", "Proveedor de Carulla / Grupo Éxito para carne sostenible"],
    alertas: [
      { tipo: "positiva", titulo: "Primera certificación Rainforest Alliance ganadera en Colombia", desc: "Agrolonja obtuvo la primera certificación Rainforest Alliance para ganadería en Colombia, en alianza con Grupo Éxito, MinAmbiente, WWF y Fundación Natura.", fecha: "2023", fuente: "Fundación Natura / CONtexto Ganadero" },
    ],
    descripcion: "Hito histórico en sostenibilidad ganadera colombiana. Primera finca en el país certificada por Rainforest Alliance, siendo proveedora de carne sostenible para Carulla.",
    website: "grupoexito.com.co", reporteESG: true,
  },
  {
    id: 12, nombre: "Ganadería Extensiva — Amazonia", sector: "Ganadería", pais: "Colombia", fundada: null,
    logo: "⚠️", estado: "critico", scoreTotal: 5,
    scores: { ambiente: 3, social: 8, gobernanza: 4 },
    certificaciones: [],
    practicas: [],
    alertas: [
      { tipo: "ambiental", titulo: "Deforestación en PNN Sierra de la Macarena", desc: "El IDEAM confirmó que la pérdida de bosque en Sierra de la Macarena está asociada a ganadería extensiva ilegal. Se han abierto procesos sancionatorios en Vistahermosa.", fecha: "2024", fuente: "IDEAM / Mongabay Latam" },
      { tipo: "ambiental", titulo: "Incendios forestales para ampliar frontera ganadera", desc: "Entre enero y marzo 2024, en temporada seca del Caquetá, se registraron incendios provocados para ampliar terrenos ganaderos a costa de selva amazónica.", fecha: "2024", fuente: "Mongabay Latam" },
      { tipo: "denuncia", titulo: "Presión de la regulación europea EUDR", desc: "La ley europea anti-deforestación (EUDR) entrará en vigor en 2025–2026 y exigirá trazabilidad libre de deforestación para carne exportada. Colombia enfrenta retos serios de cumplimiento.", fecha: "2025", fuente: "Mongabay / ecoticias.com" },
    ],
    descripcion: "Categoría que representa la ganadería extensiva sin certificar en zonas de frontera agrícola en la Amazonia colombiana. Alta presión de deforestación ilegal, sin trazabilidad ni políticas sostenibles.",
    website: null, reporteESG: false,
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const ScoreBar = ({ value, color = C.green }) => (
  <div style={{ height: 5, background: "#1f2d45", borderRadius: 3, overflow: "hidden" }}>
    <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 3, transition: "width 0.6s" }} />
  </div>
);

const getScoreColor = (s) =>
  s >= 80 ? C.green : s >= 60 ? "#4ade80" : s >= 40 ? C.yellow : C.red;

const Badge = ({ children, color, bg }) => (
  <span style={{
    background: bg, color, border: `1px solid ${color}33`,
    borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600,
    display: "inline-block",
  }}>{children}</span>
);

// ── Tarjeta empresa ───────────────────────────────────────────────────────────
function EmpresaCard({ e, isSelected, onClick }) {
  const st = STATUS[e.estado];
  const sc = getScoreColor(e.scoreTotal);
  const alertasNeg = e.alertas.filter(a => a.tipo !== "positiva");
  return (
    <div onClick={onClick} style={{
      background: isSelected ? C.cardHover : C.card,
      border: `1.5px solid ${isSelected ? st.color : C.border}`,
      borderRadius: 16, padding: "18px 20px", cursor: "pointer",
      transition: "all 0.2s",
      boxShadow: isSelected ? `0 0 20px ${st.color}22` : "none",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: C.border, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 22, flexShrink: 0,
        }}>{e.logo}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 2 }}>{e.nombre}</div>
          <div style={{ fontSize: 11, color: C.textDim }}>{e.sector} · {e.pais}</div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: sc, lineHeight: 1 }}>{e.scoreTotal}</div>
          <div style={{ fontSize: 10, color: C.textDim }}>/100</div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <Badge color={st.color} bg={st.bg}>{st.icon} {st.label}</Badge>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {alertasNeg.length > 0 && (
            <span style={{ fontSize: 11, color: C.red, background: C.redBg, padding: "2px 8px", borderRadius: 10 }}>
              🚨 {alertasNeg.length} alerta{alertasNeg.length > 1 ? "s" : ""}
            </span>
          )}
          {e.certificaciones.length > 0 && (
            <span style={{ fontSize: 11, color: C.green, background: C.greenBg, padding: "2px 8px", borderRadius: 10 }}>
              🏅 {e.certificaciones.length}
            </span>
          )}
          {!e.reporteESG && (
            <span style={{ fontSize: 10, color: C.yellow }}>Sin reporte ESG</span>
          )}
        </div>
      </div>
      <ScoreBar value={e.scoreTotal} color={sc} />
    </div>
  );
}

// ── Panel de detalle ──────────────────────────────────────────────────────────
function EmpresaDetail({ e, onClose }) {
  const st = STATUS[e.estado];
  const [tab, setTab] = useState("resumen");

  return (
    <div style={{
      background: C.card, border: `1.5px solid ${st.color}44`,
      borderRadius: 20, padding: 28, position: "relative",
    }}>
      <button onClick={onClose} style={{
        position: "absolute", top: 16, right: 16,
        background: C.border, border: "none", width: 28, height: 28,
        borderRadius: "50%", cursor: "pointer", color: C.textMid, fontSize: 14,
      }}>✕</button>

      {/* Header */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 20 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 16, background: C.border,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0,
        }}>{e.logo}</div>
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: "0 0 4px 0", fontSize: 20, color: C.text }}>{e.nombre}</h2>
          <div style={{ fontSize: 13, color: C.textMid, marginBottom: 8 }}>
            {e.sector} · {e.pais} {e.fundada ? `· Fundada ${e.fundada}` : ""} {e.website ? `· ${e.website}` : ""}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <Badge color={st.color} bg={st.bg}>{st.icon} {st.label}</Badge>
            {e.reporteESG
              ? <Badge color={C.green} bg={C.greenBg}>✓ Publica Reporte ESG</Badge>
              : <Badge color={C.red} bg={C.redBg}>✗ Sin Reporte ESG</Badge>}
          </div>
        </div>
        <div style={{ textAlign: "center", flexShrink: 0 }}>
          <div style={{ fontSize: 42, fontWeight: 700, color: getScoreColor(e.scoreTotal), lineHeight: 1 }}>{e.scoreTotal}</div>
          <div style={{ fontSize: 11, color: C.textDim }}>Score ESG</div>
        </div>
      </div>

      {/* Score breakdown */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
        {[
          { label: "🌿 Ambiente", val: e.scores.ambiente },
          { label: "🤝 Social", val: e.scores.social },
          { label: "⚖️ Gobernanza", val: e.scores.gobernanza },
        ].map(s => (
          <div key={s.label} style={{ background: "#0f1929", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 12, color: C.textMid, marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: getScoreColor(s.val), marginBottom: 6 }}>{s.val}</div>
            <ScoreBar value={s.val} color={getScoreColor(s.val)} />
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "#0f1929", borderRadius: 10, padding: 4 }}>
        {[
          { id: "resumen", label: "📋 Resumen" },
          { id: "certificaciones", label: `🏅 Certificaciones (${e.certificaciones.length})` },
          { id: "practicas", label: `✅ Prácticas (${e.practicas.length})` },
          { id: "alertas", label: `🚨 Alertas (${e.alertas.length})` },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: "8px 6px",
            background: tab === t.id ? C.card : "transparent",
            border: `1px solid ${tab === t.id ? C.borderLight : "transparent"}`,
            color: tab === t.id ? C.text : C.textDim,
            borderRadius: 8, cursor: "pointer", fontFamily: "inherit",
            fontSize: 11, fontWeight: tab === t.id ? 600 : 400, transition: "all 0.15s",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "resumen" && (
        <p style={{ color: C.textMid, fontSize: 14, lineHeight: 1.7, margin: 0 }}>{e.descripcion}</p>
      )}

      {tab === "certificaciones" && (
        <div>
          {e.certificaciones.length === 0 ? (
            <div style={{ color: C.red, fontSize: 13, padding: 16, background: C.redBg, borderRadius: 12 }}>
              ⚠️ Esta empresa no cuenta con certificaciones ESG verificables.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {e.certificaciones.map((cert, i) => (
                <div key={i} style={{
                  background: C.greenBg, border: `1px solid ${C.green}33`,
                  borderRadius: 10, padding: "10px 14px",
                  display: "flex", alignItems: "center", gap: 10,
                }}>
                  <span style={{ fontSize: 16 }}>🏅</span>
                  <span style={{ fontSize: 13, color: C.text }}>{cert}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "practicas" && (
        <div>
          {e.practicas.length === 0 ? (
            <div style={{ color: C.yellow, fontSize: 13, padding: 16, background: C.yellowBg, borderRadius: 12 }}>
              Sin prácticas sostenibles documentadas.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {e.practicas.map((p, i) => (
                <div key={i} style={{
                  background: "#0f1929", borderLeft: `3px solid ${C.green}`,
                  borderRadius: "0 10px 10px 0", padding: "10px 14px",
                }}>
                  <span style={{ fontSize: 13, color: C.textMid }}>✓ {p}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "alertas" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {e.alertas.length === 0 ? (
            <div style={{ color: C.green, fontSize: 13, padding: 16, background: C.greenBg, borderRadius: 12 }}>
              ✓ Sin alertas ni denuncias registradas.
            </div>
          ) : e.alertas.map((a, i) => {
            const at = ALERT_TYPES[a.tipo];
            return (
              <div key={i} style={{
                background: "#0f1929", border: `1px solid ${at.color}33`,
                borderRadius: 12, padding: 16,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 16 }}>{at.icon}</span>
                  <span style={{
                    fontSize: 11, fontWeight: 700, color: at.color,
                    background: `${at.color}18`, padding: "2px 8px", borderRadius: 20,
                  }}>{at.label}</span>
                  <span style={{ fontSize: 11, color: C.textDim, marginLeft: "auto" }}>{a.fecha}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 6 }}>{a.titulo}</div>
                <div style={{ fontSize: 12, color: C.textMid, lineHeight: 1.6, marginBottom: 6 }}>{a.desc}</div>
                <div style={{ fontSize: 10, color: C.textDim }}>Fuente: {a.fuente}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Formulario de registro ────────────────────────────────────────────────────
function FormRegistro({ onClose, onAdd }) {
  const [form, setForm] = useState({
    nombre: "", sector: "Moda y Lujo", pais: "", logo: "🏢",
    estado: "proceso", scoreTotal: 50,
    scores: { ambiente: 50, social: 50, gobernanza: 50 },
    certificaciones: "", practicas: "", descripcion: "",
    reporteESG: false,
    nuevaAlerta: { tipo: "denuncia", titulo: "", desc: "", fecha: new Date().getFullYear().toString(), fuente: "" },
    alertas: [],
  });

  const addAlerta = () => {
    if (!form.nuevaAlerta.titulo) return;
    setForm(f => ({ ...f, alertas: [...f.alertas, f.nuevaAlerta], nuevaAlerta: { tipo: "denuncia", titulo: "", desc: "", fecha: new Date().getFullYear().toString(), fuente: "" } }));
  };

  const handleSubmit = () => {
    if (!form.nombre) return;
    onAdd({
      ...form, id: Date.now(),
      certificaciones: form.certificaciones ? form.certificaciones.split("\n").filter(Boolean) : [],
      practicas: form.practicas ? form.practicas.split("\n").filter(Boolean) : [],
    });
    onClose();
  };

  const inp = {
    background: "#0f1929", border: `1px solid ${C.border}`, color: C.text,
    padding: "10px 14px", borderRadius: 10, fontFamily: "inherit",
    fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box",
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(6px)" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 22, padding: 32, width: 600, maxHeight: "90vh", overflowY: "auto" }}>
        <h2 style={{ margin: "0 0 24px 0", fontSize: 18, color: C.text }}>➕ Registrar Empresa</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          {[
            { label: "Nombre empresa", key: "nombre", placeholder: "Ej. Zara" },
            { label: "País", key: "pais", placeholder: "Colombia" },
          ].map(f => (
            <div key={f.key}>
              <label style={{ fontSize: 11, color: C.textDim, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>{f.label}</label>
              <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                style={inp} placeholder={f.placeholder} />
            </div>
          ))}
          <div>
            <label style={{ fontSize: 11, color: C.textDim, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Sector</label>
            <select value={form.sector} onChange={e => setForm(p => ({ ...p, sector: e.target.value }))} style={inp}>
              {TIPOS.filter(t => t !== "Todos").map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 11, color: C.textDim, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Estado ESG</label>
            <select value={form.estado} onChange={e => setForm(p => ({ ...p, estado: e.target.value }))} style={inp}>
              {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 11, color: C.textDim, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Score total: <span style={{ color: getScoreColor(form.scoreTotal) }}>{form.scoreTotal}</span></label>
          <input type="range" min={0} max={100} value={form.scoreTotal}
            onChange={e => setForm(p => ({ ...p, scoreTotal: +e.target.value }))}
            style={{ width: "100%", accentColor: C.green }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
          {["ambiente", "social", "gobernanza"].map(k => (
            <div key={k}>
              <label style={{ fontSize: 10, color: C.textDim, display: "block", marginBottom: 4, textTransform: "uppercase" }}>{k}: {form.scores[k]}</label>
              <input type="range" min={0} max={100} value={form.scores[k]}
                onChange={e => setForm(p => ({ ...p, scores: { ...p.scores, [k]: +e.target.value } }))}
                style={{ width: "100%", accentColor: C.green }} />
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 11, color: C.textDim, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Certificaciones (una por línea)</label>
          <textarea value={form.certificaciones} onChange={e => setForm(p => ({ ...p, certificaciones: e.target.value }))}
            style={{ ...inp, height: 70, resize: "vertical" }} placeholder={"B Corp\nISO 14001\nRainforest Alliance"} />
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 11, color: C.textDim, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Prácticas sostenibles (una por línea)</label>
          <textarea value={form.practicas} onChange={e => setForm(p => ({ ...p, practicas: e.target.value }))}
            style={{ ...inp, height: 70, resize: "vertical" }} placeholder="100% energía renovable" />
        </div>

        {/* Alertas */}
        <div style={{ marginBottom: 14, background: "#0a1220", borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 12, color: C.textDim, marginBottom: 12, fontWeight: 600 }}>🚨 Añadir Alerta / Denuncia</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
            <select value={form.nuevaAlerta.tipo} onChange={e => setForm(p => ({ ...p, nuevaAlerta: { ...p.nuevaAlerta, tipo: e.target.value } }))} style={{ ...inp }}>
              {Object.entries(ALERT_TYPES).map(([k, v]) => <option key={k} value={k}>{v.icon} {v.label}</option>)}
            </select>
            <input value={form.nuevaAlerta.fecha} onChange={e => setForm(p => ({ ...p, nuevaAlerta: { ...p.nuevaAlerta, fecha: e.target.value } }))}
              style={inp} placeholder="Año (ej. 2024)" />
          </div>
          <input value={form.nuevaAlerta.titulo} onChange={e => setForm(p => ({ ...p, nuevaAlerta: { ...p.nuevaAlerta, titulo: e.target.value } }))}
            style={{ ...inp, marginBottom: 8 }} placeholder="Título de la alerta" />
          <textarea value={form.nuevaAlerta.desc} onChange={e => setForm(p => ({ ...p, nuevaAlerta: { ...p.nuevaAlerta, desc: e.target.value } }))}
            style={{ ...inp, height: 60, resize: "vertical", marginBottom: 8 }} placeholder="Descripción de la denuncia o alerta..." />
          <input value={form.nuevaAlerta.fuente} onChange={e => setForm(p => ({ ...p, nuevaAlerta: { ...p.nuevaAlerta, fuente: e.target.value } }))}
            style={{ ...inp, marginBottom: 8 }} placeholder="Fuente (ej. Reuters, ONG, MinAmbiente)" />
          <button onClick={addAlerta} style={{
            background: `${C.yellow}22`, border: `1px solid ${C.yellow}`, color: C.yellow,
            padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontSize: 12,
          }}>+ Agregar alerta</button>
          {form.alertas.length > 0 && (
            <div style={{ marginTop: 8, fontSize: 11, color: C.textDim }}>{form.alertas.length} alerta(s) añadida(s)</div>
          )}
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 11, color: C.textDim, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Descripción general</label>
          <textarea value={form.descripcion} onChange={e => setForm(p => ({ ...p, descripcion: e.target.value }))}
            style={{ ...inp, height: 80, resize: "vertical" }} />
        </div>

        <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, cursor: "pointer", fontSize: 13, color: C.textMid }}>
          <input type="checkbox" checked={form.reporteESG} onChange={e => setForm(p => ({ ...p, reporteESG: e.target.checked }))} />
          Publica reporte ESG anual
        </label>

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={handleSubmit} disabled={!form.nombre} style={{
            flex: 1, background: form.nombre ? `linear-gradient(135deg, ${C.green}, ${C.greenDim})` : C.border,
            border: "none", color: form.nombre ? "#fff" : C.textDim,
            padding: 13, borderRadius: 10, cursor: form.nombre ? "pointer" : "not-allowed",
            fontFamily: "inherit", fontSize: 14, fontWeight: 600,
          }}>Registrar Empresa</button>
          <button onClick={onClose} style={{
            padding: "13px 20px", background: "transparent",
            border: `1px solid ${C.border}`, color: C.textMid,
            borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontSize: 14,
          }}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

// ── App principal ─────────────────────────────────────────────────────────────
export default function MonitorApp() {
  const [empresas, setEmpresas] = useState(EMPRESAS_INIT);
  const [selectedId, setSelectedId] = useState(null);
  const [filterTipo, setFilterTipo] = useState("Todos");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("score");
  const [showForm, setShowForm] = useState(false);
  const [showSoloAlertas, setShowSoloAlertas] = useState(false);

  const filtered = empresas
    .filter(e => filterTipo === "Todos" || e.sector === filterTipo)
    .filter(e => filterEstado === "todos" || e.estado === filterEstado)
    .filter(e => !showSoloAlertas || e.alertas.some(a => a.tipo !== "positiva"))
    .filter(e => e.nombre.toLowerCase().includes(search.toLowerCase()) || e.sector.toLowerCase().includes(search.toLowerCase()) || e.pais.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === "score" ? b.scoreTotal - a.scoreTotal : a.nombre.localeCompare(b.nombre));

  const selected = empresas.find(e => e.id === selectedId);
  const totalAlertas = empresas.reduce((acc, e) => acc + e.alertas.filter(a => a.tipo !== "positiva").length, 0);

  const counts = {
    lider: empresas.filter(e => e.estado === "lider").length,
    bueno: empresas.filter(e => e.estado === "bueno").length,
    proceso: empresas.filter(e => e.estado === "proceso").length,
    critico: empresas.filter(e => e.estado === "critico").length,
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Segoe UI', system-ui, sans-serif", color: C.text }}>

      {/* Header */}
      <div style={{ background: "#080d18", borderBottom: `1px solid ${C.border}`, padding: "16px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg, #22c55e, #16a34a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌍</div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: "3px", color: C.green, textTransform: "uppercase" }}>Monitor Global</div>
            <div style={{ fontSize: 17, fontWeight: 700 }}>Transparencia & Sostenibilidad Empresarial</div>
          </div>
        </div>
        <button onClick={() => setShowForm(true)} style={{
          background: `linear-gradient(135deg, ${C.green}, ${C.greenDim})`,
          border: "none", color: "#fff", padding: "10px 20px",
          borderRadius: 10, cursor: "pointer", fontFamily: "inherit",
          fontSize: 13, fontWeight: 600,
        }}>+ Registrar Empresa</button>
      </div>

      {/* Stats */}
      <div style={{ padding: "20px 28px", display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
        {[
          { label: "Líderes ESG", val: counts.lider, color: C.green, bg: C.greenBg, icon: "✦" },
          { label: "Buenas Prácticas", val: counts.bueno, color: "#4ade80", bg: "#052e16", icon: "▲" },
          { label: "En Proceso", val: counts.proceso, color: C.yellow, bg: C.yellowBg, icon: "◑" },
          { label: "Crítico", val: counts.critico, color: C.red, bg: C.redBg, icon: "○" },
          { label: "Alertas Activas", val: totalAlertas, color: C.red, bg: C.redBg, icon: "🚨" },
        ].map((s, i) => (
          <div key={i} style={{ background: s.bg, border: `1px solid ${s.color}33`, borderRadius: 14, padding: "16px 18px" }}>
            <div style={{ fontSize: 11, color: s.color, opacity: 0.7, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.icon} {s.val}</div>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div style={{ padding: "0 28px 16px", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <input placeholder="🔍 Buscar empresa, sector, país..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ background: C.card, border: `1px solid ${C.border}`, color: C.text, padding: "9px 14px", borderRadius: 10, fontFamily: "inherit", fontSize: 13, outline: "none", width: 260 }} />

        <select value={filterTipo} onChange={e => setFilterTipo(e.target.value)}
          style={{ background: C.card, border: `1px solid ${C.border}`, color: C.textMid, padding: "9px 14px", borderRadius: 10, fontFamily: "inherit", fontSize: 13, cursor: "pointer" }}>
          {TIPOS.map(t => <option key={t}>{t}</option>)}
        </select>

        <div style={{ display: "flex", gap: 5 }}>
          {[
            { val: "todos", label: "Todos" },
            ...Object.entries(STATUS).map(([k, v]) => ({ val: k, label: `${v.icon} ${v.label}` }))
          ].map(f => (
            <button key={f.val} onClick={() => setFilterEstado(f.val)} style={{
              background: filterEstado === f.val ? C.cardHover : "transparent",
              border: `1px solid ${filterEstado === f.val ? C.borderLight : C.border}`,
              color: filterEstado === f.val ? C.text : C.textDim,
              padding: "8px 12px", borderRadius: 8, cursor: "pointer",
              fontFamily: "inherit", fontSize: 12, transition: "all 0.15s",
            }}>{f.label}</button>
          ))}
        </div>

        <button onClick={() => setShowSoloAlertas(!showSoloAlertas)} style={{
          background: showSoloAlertas ? C.redBg : "transparent",
          border: `1px solid ${showSoloAlertas ? C.red : C.border}`,
          color: showSoloAlertas ? C.red : C.textDim,
          padding: "8px 14px", borderRadius: 8, cursor: "pointer",
          fontFamily: "inherit", fontSize: 12,
        }}>🚨 Solo con alertas</button>

        <div style={{ marginLeft: "auto", display: "flex", gap: 5 }}>
          {[{ val: "score", label: "Por Score ↓" }, { val: "nombre", label: "A–Z" }].map(s => (
            <button key={s.val} onClick={() => setSortBy(s.val)} style={{
              background: sortBy === s.val ? C.card : "transparent",
              border: `1px solid ${sortBy === s.val ? C.borderLight : C.border}`,
              color: sortBy === s.val ? C.text : C.textDim,
              padding: "8px 12px", borderRadius: 8, cursor: "pointer",
              fontFamily: "inherit", fontSize: 12,
            }}>{s.label}</button>
          ))}
        </div>

        <span style={{ fontSize: 11, color: C.textDim }}>{filtered.length} empresa{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      {/* Contenido */}
      <div style={{ padding: "0 28px 32px", display: "grid", gridTemplateColumns: selected ? "380px 1fr" : "1fr", gap: 20 }}>

        {/* Lista */}
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr" : "repeat(3, 1fr)", gap: 12, alignContent: "start" }}>
          {filtered.map(e => (
            <EmpresaCard key={e.id} e={e}
              isSelected={selectedId === e.id}
              onClick={() => setSelectedId(selectedId === e.id ? null : e.id)} />
          ))}
          {filtered.length === 0 && (
            <div style={{ gridColumn: "1/-1", padding: 48, textAlign: "center", color: C.textDim, fontSize: 14 }}>
              No se encontraron empresas con estos filtros.
            </div>
          )}
        </div>

        {/* Detalle */}
        {selected && <EmpresaDetail e={selected} onClose={() => setSelectedId(null)} />}
      </div>

      {/* Modal */}
      {showForm && (
        <FormRegistro
          onClose={() => setShowForm(false)}
          onAdd={(e) => setEmpresas(prev => [...prev, e])}
        />
      )}

      <div style={{ textAlign: "center", padding: "16px 0 32px", fontSize: 11, color: C.textDim }}>
        Monitor de Sostenibilidad Global · Datos basados en fuentes públicas verificadas · {new Date().getFullYear()}
      </div>
    </div>
  );
}
