import { useState } from "react";

const STATUS = {
  certified: { label: "Certificada", color: "#52b788", bg: "#1a3d2b", dot: "#52b788", icon: "✦" },
  inProgress: { label: "En Proceso", color: "#f4a261", bg: "#3d2a10", dot: "#f4a261", icon: "◑" },
  notStarted: { label: "Sin Política", color: "#e63946", bg: "#3d1015", dot: "#e63946", icon: "○" },
};

const SECTORS = ["Todos", "Tecnología", "Manufactura", "Alimentación", "Retail", "Energía", "Finanzas"];

const POLICIES = [
  { id: "emissions", label: "Emisiones CO₂", icon: "💨", cat: "env" },
  { id: "renewable", label: "Energía Renovable", icon: "⚡", cat: "env" },
  { id: "waste", label: "Gestión Residuos", icon: "♻️", cat: "env" },
  { id: "diversity", label: "Diversidad", icon: "🤝", cat: "soc" },
  { id: "wages", label: "Salario Justo", icon: "💰", cat: "soc" },
  { id: "transparency", label: "Transparencia", icon: "📊", cat: "gov" },
  { id: "ethics", label: "Código Ético", icon: "⚖️", cat: "gov" },
  { id: "supply", label: "Cadena Suministro", icon: "🏭", cat: "env" },
];

const INIT_COMPANIES = [
  {
    id: 1, name: "EcoTech Solutions", sector: "Tecnología", country: "España",
    overall: "certified", score: 88,
    policies: { emissions: "certified", renewable: "certified", waste: "certified", diversity: "certified", wages: "inProgress", transparency: "certified", ethics: "certified", supply: "inProgress" },
    notes: "Pionera en tecnología verde. Certificación B Corp desde 2021.",
  },
  {
    id: 2, name: "Alimentos Del Valle", sector: "Alimentación", country: "Colombia",
    overall: "inProgress", score: 61,
    policies: { emissions: "inProgress", renewable: "notStarted", waste: "certified", diversity: "inProgress", wages: "certified", transparency: "inProgress", ethics: "certified", supply: "notStarted" },
    notes: "Comprometida con agricultura regenerativa. Inició plan de transición energética.",
  },
  {
    id: 3, name: "MegaRetail Corp", sector: "Retail", country: "México",
    overall: "notStarted", score: 28,
    policies: { emissions: "notStarted", renewable: "notStarted", waste: "inProgress", diversity: "notStarted", wages: "notStarted", transparency: "notStarted", ethics: "inProgress", supply: "notStarted" },
    notes: "Sin reporte ESG publicado. Presión de inversores para iniciar políticas.",
  },
  {
    id: 4, name: "GreenPower Ibérica", sector: "Energía", country: "Portugal",
    overall: "certified", score: 94,
    policies: { emissions: "certified", renewable: "certified", waste: "certified", diversity: "certified", wages: "certified", transparency: "certified", ethics: "certified", supply: "certified" },
    notes: "Referente europeo en sostenibilidad. 100% renovable y carbono neutro.",
  },
  {
    id: 5, name: "Banco Futuro", sector: "Finanzas", country: "Argentina",
    overall: "inProgress", score: 55,
    policies: { emissions: "inProgress", renewable: "inProgress", waste: "certified", diversity: "certified", wages: "inProgress", transparency: "certified", ethics: "certified", supply: "inProgress" },
    notes: "Primer banco latinoamericano con bonos verdes. Mejorando métricas laborales.",
  },
  {
    id: 6, name: "Industrias Metálicas SA", sector: "Manufactura", country: "Chile",
    overall: "notStarted", score: 19,
    policies: { emissions: "notStarted", renewable: "notStarted", waste: "notStarted", diversity: "inProgress", wages: "notStarted", transparency: "notStarted", ethics: "notStarted", supply: "notStarted" },
    notes: "Alta huella de carbono. Bajo presión regulatoria para implementar cambios.",
  },
  {
    id: 7, name: "FreshMart", sector: "Retail", country: "Colombia",
    overall: "inProgress", score: 70,
    policies: { emissions: "certified", renewable: "inProgress", waste: "certified", diversity: "certified", wages: "certified", transparency: "inProgress", ethics: "certified", supply: "inProgress" },
    notes: "Red de tiendas con packaging 100% reciclable. Avanzando en logística verde.",
  },
  {
    id: 8, name: "DataCore Systems", sector: "Tecnología", country: "España",
    overall: "inProgress", score: 47,
    policies: { emissions: "inProgress", renewable: "notStarted", waste: "inProgress", diversity: "certified", wages: "inProgress", transparency: "certified", ethics: "certified", supply: "notStarted" },
    notes: "Centros de datos con alta demanda energética. Plan de neutralidad para 2027.",
  },
];

const getRating = (score) => {
  if (score >= 85) return { label: "Excelente", color: "#52b788" };
  if (score >= 65) return { label: "Bueno", color: "#74c69d" };
  if (score >= 45) return { label: "Regular", color: "#f4a261" };
  return { label: "Crítico", color: "#e63946" };
};

const MiniBar = ({ value, color }) => (
  <div style={{ height: 5, background: "rgba(255,255,255,0.08)", borderRadius: 3, overflow: "hidden", width: "100%" }}>
    <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 3, transition: "width 0.6s ease" }} />
  </div>
);

const PolicyDot = ({ status }) => {
  const s = STATUS[status];
  return (
    <div title={s.label} style={{
      width: 22, height: 22, borderRadius: "50%",
      background: s.bg,
      border: `1.5px solid ${s.color}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "9px", color: s.color, fontWeight: "700",
    }}>{s.icon}</div>
  );
};

export default function DirectoryApp() {
  const [companies, setCompanies] = useState(INIT_COMPANIES);
  const [filterSector, setFilterSector] = useState("Todos");
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("score");
  const [selectedId, setSelectedId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: "", sector: "Tecnología", country: "",
    score: 50, overall: "inProgress", notes: "",
    policies: Object.fromEntries(POLICIES.map(p => [p.id, "inProgress"])),
  });

  const filtered = companies
    .filter(c => filterSector === "Todos" || c.sector === filterSector)
    .filter(c => filterStatus === "all" || c.overall === filterStatus)
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.sector.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === "score" ? b.score - a.score : a.name.localeCompare(b.name));

  const counts = {
    certified: companies.filter(c => c.overall === "certified").length,
    inProgress: companies.filter(c => c.overall === "inProgress").length,
    notStarted: companies.filter(c => c.overall === "notStarted").length,
  };
  const avgScore = Math.round(companies.reduce((s, c) => s + c.score, 0) / companies.length);

  const selected = companies.find(c => c.id === selectedId);

  const handleAddCompany = () => {
    const id = Date.now();
    setCompanies([...companies, { ...newCompany, id }]);
    setShowForm(false);
    setNewCompany({
      name: "", sector: "Tecnología", country: "", score: 50, overall: "inProgress", notes: "",
      policies: Object.fromEntries(POLICIES.map(p => [p.id, "inProgress"])),
    });
  };

  const updatePolicy = (companyId, policyId, status) => {
    setCompanies(companies.map(c => {
      if (c.id !== companyId) return c;
      const updated = { ...c, policies: { ...c.policies, [policyId]: status } };
      const vals = Object.values(updated.policies);
      const score = Math.round(
        (vals.filter(v => v === "certified").length * 100 +
         vals.filter(v => v === "inProgress").length * 50) / vals.length
      );
      const cert = vals.filter(v => v === "certified").length;
      const none = vals.filter(v => v === "notStarted").length;
      const overall = cert >= 6 ? "certified" : none >= 6 ? "notStarted" : "inProgress";
      return { ...updated, score, overall };
    }));
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
    color: "#e8e8e8", padding: "10px 14px", borderRadius: "10px",
    fontFamily: "inherit", fontSize: "13px", outline: "none", width: "100%", boxSizing: "border-box",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080f1a",
      fontFamily: "'Georgia', serif",
      color: "#e8e8e8",
    }}>
      {/* Header */}
      <div style={{
        background: "rgba(255,255,255,0.025)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        padding: "20px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 40, height: 40, borderRadius: "10px",
            background: "linear-gradient(135deg, #52b788, #1b4332)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
          }}>🌍</div>
          <div>
            <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#52b788", textTransform: "uppercase" }}>Directorio ESG</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#fff" }}>Monitor de Sostenibilidad Empresarial</div>
          </div>
        </div>
        <button
          onClick={() => setShowForm(true)}
          style={{
            background: "linear-gradient(135deg, #52b788, #2d6a4f)",
            border: "none", color: "#fff",
            padding: "11px 22px", borderRadius: "10px",
            cursor: "pointer", fontFamily: "inherit", fontSize: "13px",
            fontWeight: "600", letterSpacing: "0.5px",
          }}
        >+ Añadir Empresa</button>
      </div>

      <div style={{ padding: "28px 32px", maxWidth: "1300px", margin: "0 auto" }}>

        {/* Stats Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
          {[
            { label: "Promedio ESG", value: avgScore, unit: "/100", color: getRating(avgScore).color, sub: getRating(avgScore).label },
            { label: "Certificadas", value: counts.certified, unit: " empresas", color: "#52b788", sub: `${Math.round(counts.certified/companies.length*100)}% del total` },
            { label: "En Proceso", value: counts.inProgress, unit: " empresas", color: "#f4a261", sub: `${Math.round(counts.inProgress/companies.length*100)}% del total` },
            { label: "Sin Política", value: counts.notStarted, unit: " empresas", color: "#e63946", sub: `${Math.round(counts.notStarted/companies.length*100)}% del total` },
          ].map((stat, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.035)",
              border: `1px solid ${stat.color}33`,
              borderRadius: "16px", padding: "20px 22px",
            }}>
              <div style={{ fontSize: "11px", color: "#666", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "8px" }}>{stat.label}</div>
              <div style={{ fontSize: "30px", fontWeight: "700", color: stat.color, lineHeight: 1 }}>
                {stat.value}<span style={{ fontSize: "13px", color: "#666" }}>{stat.unit}</span>
              </div>
              <div style={{ fontSize: "11px", color: "#555", marginTop: "6px" }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{
          display: "flex", gap: "12px", marginBottom: "20px",
          flexWrap: "wrap", alignItems: "center",
        }}>
          <input
            placeholder="🔍 Buscar empresa o sector..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ ...inputStyle, width: "240px", flex: "0 0 auto" }}
          />
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {SECTORS.map(s => (
              <button key={s} onClick={() => setFilterSector(s)} style={{
                background: filterSector === s ? "rgba(82,183,136,0.2)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${filterSector === s ? "#52b788" : "rgba(255,255,255,0.1)"}`,
                color: filterSector === s ? "#52b788" : "#888",
                padding: "7px 14px", borderRadius: "8px", cursor: "pointer",
                fontFamily: "inherit", fontSize: "12px", transition: "all 0.2s",
              }}>{s}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "6px", marginLeft: "auto" }}>
            {[
              { val: "all", label: "Todas" },
              { val: "certified", label: "✦ Certificadas" },
              { val: "inProgress", label: "◑ En Proceso" },
              { val: "notStarted", label: "○ Sin Política" },
            ].map(f => (
              <button key={f.val} onClick={() => setFilterStatus(f.val)} style={{
                background: filterStatus === f.val ? "rgba(255,255,255,0.08)" : "transparent",
                border: `1px solid ${filterStatus === f.val ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)"}`,
                color: filterStatus === f.val ? "#ddd" : "#666",
                padding: "7px 14px", borderRadius: "8px", cursor: "pointer",
                fontFamily: "inherit", fontSize: "12px", transition: "all 0.2s",
              }}>{f.label}</button>
            ))}
          </div>
        </div>

        {/* Policy legend */}
        <div style={{
          display: "flex", gap: "18px", marginBottom: "16px",
          padding: "12px 18px",
          background: "rgba(255,255,255,0.02)",
          borderRadius: "10px",
          border: "1px solid rgba(255,255,255,0.05)",
          flexWrap: "wrap", alignItems: "center",
        }}>
          <span style={{ fontSize: "11px", color: "#555", letterSpacing: "1px", textTransform: "uppercase" }}>Estado:</span>
          {Object.entries(STATUS).map(([key, s]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color }} />
              <span style={{ fontSize: "12px", color: "#888" }}>{s.label}</span>
            </div>
          ))}
          <span style={{ marginLeft: "auto", fontSize: "11px", color: "#444" }}>{filtered.length} empresa{filtered.length !== 1 ? "s" : ""}</span>
        </div>

        {/* Table */}
        <div style={{
          background: "rgba(255,255,255,0.025)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "20px",
          overflow: "hidden",
        }}>
          {/* Table Header */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 80px 80px repeat(8, 32px) 36px",
            gap: "8px",
            padding: "14px 20px",
            background: "rgba(255,255,255,0.03)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            alignItems: "center",
          }}>
            <div style={{ fontSize: "11px", color: "#555", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}
              onClick={() => setSortBy("name")}>
              Empresa {sortBy === "name" ? "↑" : ""}
            </div>
            <div style={{ fontSize: "11px", color: "#555", letterSpacing: "1px", textTransform: "uppercase" }}>Sector</div>
            <div style={{ fontSize: "11px", color: "#555", letterSpacing: "1px", textTransform: "uppercase" }}>Estado</div>
            <div style={{ fontSize: "11px", color: "#555", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}
              onClick={() => setSortBy("score")}>
              Score {sortBy === "score" ? "↓" : ""}
            </div>
            {POLICIES.map(p => (
              <div key={p.id} title={p.label} style={{ fontSize: "14px", textAlign: "center" }}>{p.icon}</div>
            ))}
            <div />
          </div>

          {/* Rows */}
          {filtered.map((company, idx) => {
            const r = getRating(company.score);
            const st = STATUS[company.overall];
            return (
              <div
                key={company.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 80px 80px repeat(8, 32px) 36px",
                  gap: "8px",
                  padding: "16px 20px",
                  alignItems: "center",
                  borderBottom: idx < filtered.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  background: selectedId === company.id ? "rgba(82,183,136,0.07)" : "transparent",
                  transition: "background 0.2s",
                  cursor: "pointer",
                }}
                onClick={() => setSelectedId(selectedId === company.id ? null : company.id)}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "600", color: "#ddd" }}>{company.name}</div>
                  <div style={{ fontSize: "11px", color: "#555", marginTop: "2px" }}>{company.country}</div>
                </div>
                <div style={{
                  fontSize: "11px", color: "#777",
                  background: "rgba(255,255,255,0.05)",
                  padding: "4px 10px", borderRadius: "6px",
                  display: "inline-block",
                }}>{company.sector}</div>
                <div style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  fontSize: "11px", color: st.color,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: st.color, flexShrink: 0 }} />
                  <span style={{ whiteSpace: "nowrap" }}>{st.label}</span>
                </div>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: "700", color: r.color, marginBottom: "4px" }}>{company.score}</div>
                  <MiniBar value={company.score} color={r.color} />
                </div>
                {POLICIES.map(p => (
                  <div key={p.id} style={{ display: "flex", justifyContent: "center" }}>
                    <PolicyDot status={company.policies[p.id]} />
                  </div>
                ))}
                <div style={{ fontSize: "14px", color: "#444", textAlign: "center" }}>
                  {selectedId === company.id ? "▲" : "▼"}
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div style={{ padding: "48px", textAlign: "center", color: "#444", fontSize: "14px" }}>
              No se encontraron empresas con los filtros aplicados.
            </div>
          )}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{
            marginTop: "20px",
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${STATUS[selected.overall].color}44`,
            borderRadius: "20px",
            padding: "28px",
            animation: "fadeIn 0.3s ease",
          }}>
            <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
              <div>
                <h2 style={{ margin: "0 0 6px 0", fontSize: "22px", color: "#fff" }}>{selected.name}</h2>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <span style={{ fontSize: "12px", color: "#777", background: "rgba(255,255,255,0.05)", padding: "3px 10px", borderRadius: "6px" }}>{selected.sector}</span>
                  <span style={{ fontSize: "12px", color: "#777" }}>📍 {selected.country}</span>
                  <span style={{
                    fontSize: "12px", padding: "3px 10px", borderRadius: "6px",
                    background: STATUS[selected.overall].bg,
                    color: STATUS[selected.overall].color,
                  }}>{STATUS[selected.overall].label}</span>
                </div>
                {selected.notes && (
                  <p style={{ margin: "12px 0 0 0", fontSize: "13px", color: "#888", fontStyle: "italic", maxWidth: "600px" }}>
                    "{selected.notes}"
                  </p>
                )}
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "42px", fontWeight: "700", color: getRating(selected.score).color, lineHeight: 1 }}>
                  {selected.score}
                </div>
                <div style={{ fontSize: "12px", color: "#666" }}>Puntuación ESG</div>
              </div>
            </div>

            <div style={{ fontSize: "12px", color: "#666", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "14px" }}>
              Editar Políticas
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
              {POLICIES.map(policy => {
                const st = STATUS[selected.policies[policy.id]];
                return (
                  <div key={policy.id} style={{
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid ${st.color}44`,
                    borderRadius: "12px",
                    padding: "14px",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                      <span style={{ fontSize: "16px" }}>{policy.icon}</span>
                      <span style={{ fontSize: "12px", color: "#bbb", fontWeight: "600" }}>{policy.label}</span>
                    </div>
                    <div style={{ display: "flex", gap: "4px" }}>
                      {Object.entries(STATUS).map(([key, s]) => (
                        <button
                          key={key}
                          onClick={e => { e.stopPropagation(); updatePolicy(selected.id, policy.id, key); }}
                          title={s.label}
                          style={{
                            flex: 1,
                            padding: "5px 0",
                            border: `1px solid ${selected.policies[policy.id] === key ? s.color : "rgba(255,255,255,0.08)"}`,
                            background: selected.policies[policy.id] === key ? s.bg : "transparent",
                            color: s.color,
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "10px",
                            fontFamily: "inherit",
                            fontWeight: "600",
                            transition: "all 0.15s",
                          }}
                        >
                          {s.icon}
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: "10px", color: st.color, marginTop: "6px", textAlign: "center" }}>
                      {st.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Add Company Modal */}
        {showForm && (
          <div style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.75)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 1000, backdropFilter: "blur(6px)",
          }}
            onClick={e => e.target === e.currentTarget && setShowForm(false)}
          >
            <div style={{
              background: "#0f1e30",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "22px",
              padding: "32px",
              width: "540px",
              maxHeight: "90vh",
              overflowY: "auto",
            }}>
              <h2 style={{ margin: "0 0 24px 0", fontSize: "20px", color: "#fff" }}>Añadir Nueva Empresa</h2>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                <div>
                  <label style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>Nombre</label>
                  <input value={newCompany.name} onChange={e => setNewCompany({ ...newCompany, name: e.target.value })} style={inputStyle} placeholder="Ej. EcoSolutions" />
                </div>
                <div>
                  <label style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>País</label>
                  <input value={newCompany.country} onChange={e => setNewCompany({ ...newCompany, country: e.target.value })} style={inputStyle} placeholder="Colombia" />
                </div>
                <div>
                  <label style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>Sector</label>
                  <select value={newCompany.sector} onChange={e => setNewCompany({ ...newCompany, sector: e.target.value })}
                    style={{ ...inputStyle }}>
                    {SECTORS.filter(s => s !== "Todos").map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>Estado General</label>
                  <select value={newCompany.overall} onChange={e => setNewCompany({ ...newCompany, overall: e.target.value })}
                    style={{ ...inputStyle }}>
                    {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                  Puntuación ESG: <span style={{ color: getRating(newCompany.score).color }}>{newCompany.score}</span>
                </label>
                <input type="range" min="0" max="100" value={newCompany.score}
                  onChange={e => setNewCompany({ ...newCompany, score: Number(e.target.value) })}
                  style={{ width: "100%", accentColor: "#52b788" }} />
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>Políticas por área</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  {POLICIES.map(policy => (
                    <div key={policy.id} style={{
                      background: "rgba(255,255,255,0.03)", borderRadius: "10px", padding: "10px 12px",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                    }}>
                      <span style={{ fontSize: "12px", color: "#aaa" }}>{policy.icon} {policy.label}</span>
                      <select
                        value={newCompany.policies[policy.id]}
                        onChange={e => setNewCompany({ ...newCompany, policies: { ...newCompany.policies, [policy.id]: e.target.value } })}
                        style={{ ...inputStyle, width: "auto", padding: "4px 8px", fontSize: "11px" }}
                      >
                        {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: "22px" }}>
                <label style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>Notas</label>
                <textarea value={newCompany.notes} onChange={e => setNewCompany({ ...newCompany, notes: e.target.value })}
                  style={{ ...inputStyle, height: "70px", resize: "vertical" }} placeholder="Observaciones adicionales..." />
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <button onClick={handleAddCompany} disabled={!newCompany.name}
                  style={{
                    flex: 1, background: newCompany.name ? "linear-gradient(135deg, #52b788, #2d6a4f)" : "rgba(255,255,255,0.05)",
                    border: "none", color: newCompany.name ? "#fff" : "#555",
                    padding: "13px", borderRadius: "10px", cursor: newCompany.name ? "pointer" : "not-allowed",
                    fontFamily: "inherit", fontSize: "14px", fontWeight: "600",
                  }}>Añadir Empresa</button>
                <button onClick={() => setShowForm(false)}
                  style={{
                    padding: "13px 22px", background: "transparent",
                    border: "1px solid rgba(255,255,255,0.12)", color: "#888",
                    borderRadius: "10px", cursor: "pointer", fontFamily: "inherit", fontSize: "14px",
                  }}>Cancelar</button>
              </div>
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "32px", fontSize: "11px", color: "#333", letterSpacing: "1px" }}>
          ESG Monitor · Directorio de Sostenibilidad · {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
}
