import { useState } from "react";

const categories = [
  {
    id: "environment",
    label: "Medio Ambiente",
    icon: "🌿",
    color: "#2d6a4f",
    accent: "#52b788",
    metrics: [
      { id: "emissions", label: "Reducción de emisiones CO₂", unit: "%" },
      { id: "renewable", label: "Energía renovable utilizada", unit: "%" },
      { id: "waste", label: "Residuos reciclados", unit: "%" },
      { id: "water", label: "Eficiencia hídrica", unit: "%" },
    ],
  },
  {
    id: "social",
    label: "Social",
    icon: "🤝",
    color: "#1d3557",
    accent: "#457b9d",
    metrics: [
      { id: "diversity", label: "Diversidad e inclusión", unit: "%" },
      { id: "safety", label: "Seguridad laboral", unit: "%" },
      { id: "community", label: "Inversión comunitaria", unit: "k€" },
      { id: "wages", label: "Salario justo", unit: "%" },
    ],
  },
  {
    id: "governance",
    label: "Gobernanza",
    icon: "⚖️",
    color: "#6d2b8a",
    accent: "#9b5de5",
    metrics: [
      { id: "transparency", label: "Transparencia corporativa", unit: "%" },
      { id: "ethics", label: "Código ético implementado", unit: "%" },
      { id: "board", label: "Diversidad en directiva", unit: "%" },
      { id: "compliance", label: "Cumplimiento normativo", unit: "%" },
    ],
  },
];

const getRating = (score) => {
  if (score >= 85) return { label: "Excelente", color: "#52b788", bg: "#d8f3dc" };
  if (score >= 65) return { label: "Bueno", color: "#2d6a4f", bg: "#b7e4c7" };
  if (score >= 45) return { label: "Regular", color: "#e9c46a", bg: "#fefae0" };
  return { label: "Crítico", color: "#e63946", bg: "#ffe0e0" };
};

const CircleScore = ({ score, size = 100, color, accent }) => {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e8e8e8" strokeWidth={8} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={accent}
        strokeWidth={8}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        style={{ transition: "stroke-dasharray 0.8s cubic-bezier(0.4,0,0.2,1)" }}
      />
    </svg>
  );
};

export default function TrackerApp() {
  const initValues = {};
  categories.forEach((cat) =>
    cat.metrics.forEach((m) => (initValues[`${cat.id}_${m.id}`] = 50))
  );

  const [values, setValues] = useState(initValues);
  const [companyName, setCompanyName] = useState("Mi Empresa");
  const [editingName, setEditingName] = useState(false);
  const [activeTab, setActiveTab] = useState("environment");
  const [saved, setSaved] = useState(false);

  const catScore = (catId) => {
    const cat = categories.find((c) => c.id === catId);
    const vals = cat.metrics.map((m) => values[`${catId}_${m.id}`]);
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  };

  const totalScore = Math.round(
    categories.map((c) => catScore(c.id)).reduce((a, b) => a + b, 0) / categories.length
  );

  const rating = getRating(totalScore);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const activeCategory = categories.find((c) => c.id === activeTab);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a1628 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e8e8e8",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        padding: "24px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backdropFilter: "blur(10px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 42, height: 42,
            background: "linear-gradient(135deg, #52b788, #2d6a4f)",
            borderRadius: "12px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "20px",
          }}>🌱</div>
          <div>
            <div style={{ fontSize: "11px", letterSpacing: "3px", color: "#52b788", textTransform: "uppercase" }}>
              Rastreador ESG
            </div>
            {editingName ? (
              <input
                autoFocus
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                onBlur={() => setEditingName(false)}
                onKeyDown={(e) => e.key === "Enter" && setEditingName(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid #52b788",
                  color: "#fff",
                  fontSize: "20px",
                  fontFamily: "inherit",
                  outline: "none",
                  width: "220px",
                }}
              />
            ) : (
              <div
                style={{ fontSize: "20px", fontWeight: "700", color: "#fff", cursor: "pointer" }}
                onClick={() => setEditingName(true)}
                title="Haz clic para editar"
              >
                {companyName} <span style={{ fontSize: "13px", color: "#888" }}>✏️</span>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleSave}
          style={{
            background: saved
              ? "linear-gradient(135deg, #52b788, #2d6a4f)"
              : "rgba(82,183,136,0.15)",
            border: "1px solid #52b788",
            color: "#52b788",
            padding: "10px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "14px",
            transition: "all 0.3s",
            letterSpacing: "1px",
          }}
        >
          {saved ? "✓ Guardado" : "Guardar"}
        </button>
      </div>

      <div style={{ padding: "32px", maxWidth: "1100px", margin: "0 auto" }}>
        {/* Score Overview */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: "20px",
          marginBottom: "36px",
        }}>
          {/* Total */}
          <div style={{
            gridColumn: "1",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px",
            padding: "28px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: -30, right: -30,
              width: 100, height: 100,
              background: `radial-gradient(circle, ${rating.color}22, transparent)`,
              borderRadius: "50%",
            }} />
            <div style={{ position: "relative" }}>
              <CircleScore score={totalScore} size={110} color="#0a1628" accent={rating.color} />
              <div style={{
                position: "absolute", top: "50%", left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "26px", fontWeight: "700", color: rating.color }}>{totalScore}</div>
                <div style={{ fontSize: "10px", color: "#888" }}>/100</div>
              </div>
            </div>
            <div style={{ marginTop: "12px", textAlign: "center" }}>
              <div style={{
                display: "inline-block",
                background: rating.bg,
                color: rating.color,
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600",
                marginBottom: "4px",
              }}>{rating.label}</div>
              <div style={{ fontSize: "12px", color: "#888" }}>Puntuación Global</div>
            </div>
          </div>

          {/* Category scores */}
          {categories.map((cat) => {
            const score = catScore(cat.id);
            const r = getRating(score);
            return (
              <div
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  background: activeTab === cat.id
                    ? `linear-gradient(135deg, ${cat.color}55, ${cat.color}22)`
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${activeTab === cat.id ? cat.accent : "rgba(255,255,255,0.1)"}`,
                  borderRadius: "20px",
                  padding: "28px 20px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}>
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>{cat.icon}</div>
                <div style={{ position: "relative" }}>
                  <CircleScore score={score} size={80} color={cat.color} accent={cat.accent} />
                  <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontSize: "18px", fontWeight: "700", color: cat.accent,
                  }}>{score}</div>
                </div>
                <div style={{ marginTop: "10px", textAlign: "center" }}>
                  <div style={{ fontSize: "13px", fontWeight: "600", color: "#ddd" }}>{cat.label}</div>
                  <div style={{
                    fontSize: "11px", color: r.color, marginTop: "4px",
                    background: r.bg + "33", padding: "2px 8px", borderRadius: "10px",
                  }}>{r.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Metrics Editor */}
        <div style={{
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${activeCategory.accent}44`,
          borderRadius: "20px",
          padding: "32px",
        }}>
          <div style={{
            display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px",
          }}>
            <span style={{ fontSize: "24px" }}>{activeCategory.icon}</span>
            <div>
              <h2 style={{
                margin: 0, fontSize: "20px", fontWeight: "700",
                color: activeCategory.accent,
              }}>{activeCategory.label}</h2>
              <p style={{ margin: 0, fontSize: "13px", color: "#888" }}>
                Ajusta los indicadores de sostenibilidad
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            {activeCategory.metrics.map((metric) => {
              const key = `${activeCategory.id}_${metric.id}`;
              const val = values[key];
              return (
                <div key={metric.id} style={{
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: "14px",
                  padding: "20px 24px",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}>
                  <div style={{
                    display: "flex", justifyContent: "space-between",
                    alignItems: "flex-start", marginBottom: "14px",
                  }}>
                    <span style={{ fontSize: "14px", color: "#ccc", flex: 1, lineHeight: "1.4" }}>
                      {metric.label}
                    </span>
                    <span style={{
                      fontSize: "22px", fontWeight: "700",
                      color: activeCategory.accent, marginLeft: "12px", minWidth: "50px",
                      textAlign: "right",
                    }}>
                      {val}<span style={{ fontSize: "12px", color: "#888" }}>{metric.unit}</span>
                    </span>
                  </div>

                  {/* Slider */}
                  <div style={{ position: "relative" }}>
                    <div style={{
                      height: "6px", borderRadius: "3px",
                      background: "rgba(255,255,255,0.1)",
                      position: "relative", overflow: "hidden",
                    }}>
                      <div style={{
                        height: "100%", borderRadius: "3px",
                        width: `${val}%`,
                        background: `linear-gradient(90deg, ${activeCategory.color}, ${activeCategory.accent})`,
                        transition: "width 0.2s",
                      }} />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={val}
                      onChange={(e) =>
                        setValues({ ...values, [key]: Number(e.target.value) })
                      }
                      style={{
                        position: "absolute",
                        top: "-8px",
                        left: 0,
                        width: "100%",
                        opacity: 0,
                        cursor: "pointer",
                        height: "22px",
                      }}
                    />
                    <div style={{
                      position: "absolute",
                      top: "-7px",
                      left: `calc(${val}% - 8px)`,
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: activeCategory.accent,
                      border: "2px solid #0a1628",
                      transition: "left 0.2s",
                      pointerEvents: "none",
                      boxShadow: `0 0 8px ${activeCategory.accent}88`,
                    }} />
                  </div>

                  <div style={{
                    display: "flex", justifyContent: "space-between",
                    marginTop: "10px", fontSize: "11px", color: "#555",
                  }}>
                    <span>0</span><span>50</span><span>100</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary Table */}
        <div style={{
          marginTop: "28px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "20px",
          padding: "28px",
        }}>
          <h3 style={{ margin: "0 0 20px 0", fontSize: "16px", color: "#aaa", letterSpacing: "2px", textTransform: "uppercase" }}>
            Resumen de Indicadores
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
            {categories.map((cat) =>
              cat.metrics.map((m) => {
                const v = values[`${cat.id}_${m.id}`];
                const r = getRating(v);
                return (
                  <div key={`${cat.id}_${m.id}`} style={{
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: "10px",
                    borderLeft: `3px solid ${cat.accent}`,
                  }}>
                    <span style={{ fontSize: "12px", color: "#aaa", flex: 1 }}>{m.label}</span>
                    <span style={{
                      fontSize: "13px", fontWeight: "700",
                      color: r.color, marginLeft: "10px",
                    }}>{v}%</span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Tips & Recommendations */}
        <TipsSection totalScore={totalScore} />

        <div style={{
          textAlign: "center", marginTop: "28px",
          fontSize: "12px", color: "#444", letterSpacing: "1px",
        }}>
          ESG Tracker · Prácticas sostenibles · {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
}

function TipsSection({ totalScore }) {
  const [activeAudience, setActiveAudience] = useState("consumers");

  const consumerTips = [
    {
      icon: "🔍",
      title: "Investiga antes de comprar",
      desc: "Busca sellos y certificaciones sostenibles como FSC, Fairtrade, B Corp o ISO 14001 antes de adquirir productos de una empresa.",
      category: "Información",
      color: "#52b788",
    },
    {
      icon: "♻️",
      title: "Prefiere economía circular",
      desc: "Elige empresas que ofrezcan programas de devolución, reparación o reciclaje de sus productos. Alarga la vida útil de lo que compras.",
      category: "Consumo",
      color: "#52b788",
    },
    {
      icon: "🌱",
      title: "Apoya a empresas locales",
      desc: "Comprar local reduce emisiones de transporte y fortalece la economía comunitaria. Prioriza productores y negocios de tu región.",
      category: "Comunidad",
      color: "#457b9d",
    },
    {
      icon: "📣",
      title: "Usa tu voz como consumidor",
      desc: "Exige reportes de sostenibilidad a las marcas que consumes. Las empresas cambian cuando los clientes lo demandan activamente.",
      category: "Acción",
      color: "#9b5de5",
    },
    {
      icon: "💧",
      title: "Valora el agua y la energía",
      desc: "Escoge productos con menor huella hídrica y marcas que utilicen energías renovables en su cadena de producción.",
      category: "Medio Ambiente",
      color: "#52b788",
    },
    {
      icon: "🏷️",
      title: "Lee las etiquetas con criterio",
      desc: "Desconfía del 'greenwashing'. Términos vagos como 'ecológico' o 'natural' sin certificación no garantizan prácticas sostenibles reales.",
      category: "Información",
      color: "#e9c46a",
    },
  ];

  const companyTips = [
    {
      icon: "📊",
      title: "Publica un reporte ESG anual",
      desc: "La transparencia genera confianza. Documenta tus avances en medio ambiente, social y gobernanza con métricas verificables y metas claras.",
      category: "Gobernanza",
      color: "#9b5de5",
    },
    {
      icon: "⚡",
      title: "Transiciona a energía renovable",
      desc: "Instala paneles solares, contrata energía eólica o certifícate con RECs. Es una de las acciones de mayor impacto y retorno a largo plazo.",
      category: "Medio Ambiente",
      color: "#52b788",
    },
    {
      icon: "🏭",
      title: "Audita tu cadena de suministro",
      desc: "Verifica que tus proveedores cumplan estándares laborales y ambientales. La sostenibilidad no termina en tu empresa, abarca todo tu ecosistema.",
      category: "Social",
      color: "#457b9d",
    },
    {
      icon: "👥",
      title: "Invierte en tu equipo humano",
      desc: "Salarios justos, formación continua, diversidad e inclusión no son costos: son ventajas competitivas que reducen rotación y aumentan productividad.",
      category: "Social",
      color: "#457b9d",
    },
    {
      icon: "🎯",
      title: "Establece metas con plazos reales",
      desc: "Comprométete públicamente con objetivos medibles: neutralidad de carbono, cero residuos o paridad salarial con fechas concretas.",
      category: "Gobernanza",
      color: "#9b5de5",
    },
    {
      icon: "🌍",
      title: "Certifícate con estándares reconocidos",
      desc: "Obtén certificaciones B Corp, ISO 14001 o GRI. Validan tu esfuerzo ante clientes, inversores y reguladores con criterios objetivos e independientes.",
      category: "Gobernanza",
      color: "#9b5de5",
    },
  ];

  const tips = activeAudience === "consumers" ? consumerTips : companyTips;

  const scoreBasedTip = totalScore < 45
    ? { text: "⚠️ Puntuación crítica: se recomienda acción inmediata en todas las dimensiones ESG.", color: "#e63946" }
    : totalScore < 65
    ? { text: "📈 Hay margen de mejora considerable. Identifica las métricas más bajas y actúa primero ahí.", color: "#e9c46a" }
    : totalScore < 85
    ? { text: "✅ Buen desempeño. Sigue mejorando para alcanzar la excelencia sostenible.", color: "#52b788" }
    : { text: "🏆 ¡Excelente! Esta empresa es un referente en sostenibilidad. Mantén el estándar.", color: "#52b788" };

  return (
    <div style={{ marginTop: "32px" }}>
      {/* Score-based contextual tip */}
      <div style={{
        background: `${scoreBasedTip.color}15`,
        border: `1px solid ${scoreBasedTip.color}44`,
        borderRadius: "14px",
        padding: "16px 24px",
        marginBottom: "28px",
        fontSize: "14px",
        color: scoreBasedTip.color,
        letterSpacing: "0.3px",
        lineHeight: "1.6",
      }}>
        {scoreBasedTip.text}
      </div>

      {/* Section header */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: "20px", flexWrap: "wrap", gap: "16px",
      }}>
        <div>
          <h3 style={{
            margin: 0, fontSize: "16px", color: "#aaa",
            letterSpacing: "2px", textTransform: "uppercase",
          }}>
            Consejos & Recomendaciones
          </h3>
          <p style={{ margin: "4px 0 0 0", fontSize: "13px", color: "#555" }}>
            Guía práctica para un futuro más sostenible
          </p>
        </div>

        {/* Toggle */}
        <div style={{
          display: "flex",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "12px",
          padding: "4px",
          gap: "4px",
        }}>
          {[
            { id: "consumers", label: "🛒 Consumidores" },
            { id: "companies", label: "🏢 Empresas" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveAudience(tab.id)}
              style={{
                background: activeAudience === tab.id
                  ? "linear-gradient(135deg, #52b788, #2d6a4f)"
                  : "transparent",
                border: "none",
                color: activeAudience === tab.id ? "#fff" : "#888",
                padding: "10px 20px",
                borderRadius: "9px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "13px",
                fontWeight: activeAudience === tab.id ? "600" : "400",
                transition: "all 0.25s",
                letterSpacing: "0.3px",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tips grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "16px",
      }}>
        {tips.map((tip, i) => (
          <div
            key={i}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${tip.color}33`,
              borderRadius: "18px",
              padding: "22px",
              position: "relative",
              overflow: "hidden",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = `0 8px 24px ${tip.color}22`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* Decorative blob */}
            <div style={{
              position: "absolute", top: -20, right: -20,
              width: 70, height: 70,
              background: `radial-gradient(circle, ${tip.color}20, transparent)`,
              borderRadius: "50%",
              pointerEvents: "none",
            }} />

            <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
              <div style={{
                fontSize: "26px",
                flexShrink: 0,
                width: 46, height: 46,
                background: `${tip.color}18`,
                borderRadius: "12px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {tip.icon}
              </div>
              <div>
                <div style={{
                  display: "inline-block",
                  fontSize: "10px",
                  color: tip.color,
                  background: `${tip.color}18`,
                  padding: "2px 8px",
                  borderRadius: "20px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}>
                  {tip.category}
                </div>
                <h4 style={{
                  margin: "0 0 8px 0",
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#e8e8e8",
                  lineHeight: "1.3",
                }}>
                  {tip.title}
                </h4>
                <p style={{
                  margin: 0,
                  fontSize: "12px",
                  color: "#888",
                  lineHeight: "1.6",
                }}>
                  {tip.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
