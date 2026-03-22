import { useState } from "react";
import { supabase } from "../../services/supabase/supabaseClient";


// ─── Status config ────────────────────────────────────────────────────────────
export const Shipping_Steps = [
  { key: "CREATED",             label: "Criado",               icon: <i class="fa-solid fa-boxes-packing"></i> },
  { key: "LABEL_GENERATED",     label: "Etiqueta Gerada",      icon: <i class="fa-solid fa-tag"></i> },
  { key: "SHIPPED",             label: "Em trânsito",          icon: <i class="fa-solid fa-truck-fast"></i> },
  { key: "DELIVERED",           label: "Entregue",             icon: <i class="fa-solid fa-clipboard-check"></i> },
]

const SHIPPING_STEPS = [
  {
    key: "CREATED",
    label: "Pedido Criado",
    desc: "Seu pedido foi registrado no sistema.",
    icon: <i class="fa-solid fa-boxes-packing"></i>,
    color: "#6366f1",
  },
  {
    key: "READY_FOR_LABEL",
    label: "Preparando Envio",
    desc: "Estamos preparando seu produto para despacho.",
    icon: <i class="fa-solid fa-tag"></i>,
    color: "#f59e0b",
  },
  {
    key: "SHIPPED",
    label: "Despachado",
    desc: "Seu pedido saiu para entrega.",
    icon: <i class="fa-solid fa-truck-fast"></i>,
    color: "#3b82f6",
  },
  {
    key: "DELIVERED",
    label: "Entregue",
    desc: "Pedido entregue com sucesso. Obrigado!",
    icon: <i class="fa-solid fa-clipboard-check"></i>,
    color: "#10b981",
  },
];

function getStepIndex(status) {
  return SHIPPING_STEPS.findIndex((s) => s.key === status);
}

// ─── Timeline component ───────────────────────────────────────────────────────
function Timeline({ currentStatus }) {
  const currentIdx = getStepIndex(currentStatus);

  return (
    <div style={{ position: "relative", padding: "8px 0" }}>
      {SHIPPING_STEPS.map((step, i) => {
        const done = i <= currentIdx;
        const active = i === currentIdx;
        const isLast = i === SHIPPING_STEPS.length - 1;

        return (
          <div key={step.key} style={{ display: "flex", gap: 14, position: "relative" }}>
            {/* Line */}
            {!isLast && (
              <div
                style={{
                  position: "absolute",
                  left: 19,
                  top: 38,
                  width: 2,
                  height: "calc(100% - 4px)",
                  background: i < currentIdx ? step.color : "#e2e8f0",
                  transition: "background 0.5s",
                  zIndex: 0,
                }}
              />
            )}

            {/* Dot */}
            <div style={{ position: "relative", zIndex: 1, flexShrink: 0 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: done ? step.color : "#f1f5f9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: active ? 20 : 16,
                  transition: "all 0.3s",
                  boxShadow: active ? `0 0 0 4px ${step.color}22` : "none",
                  border: active ? `2px solid ${step.color}` : "none",
                }}
              >
                {done && !active ? "✓" : step.icon}
              </div>
            </div>

            {/* Content */}
            <div
              style={{
                paddingBottom: isLast ? 0 : 24,
                paddingTop: 8,
                flex: 1,
              }}
            >
              <div
                style={{
                  fontWeight: active ? 700 : done ? 600 : 400,
                  fontSize: active ? 15 : 14,
                  color: done ? "#0f172a" : "#94a3b8",
                  transition: "all 0.3s",
                }}
              >
                {step.label}
              </div>
              {(done || active) && (
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                  {step.desc}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Result card ──────────────────────────────────────────────────────────────
function TrackingResult({ result }) {
  const { order, shipping } = result;
  const currentStep = SHIPPING_STEPS.find((s) => s.key === shipping?.status) || SHIPPING_STEPS[0];
  const items = order.storeTest_order_item || [];
  const address = order.delivery_address || {};

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        border: "1.5px solid #e2e8f0",
        overflow: "hidden",
        boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        animation: "fadeUp 0.4s ease",
      }}
    >
      {/* Status banner */}
      <div
        style={{
          background: currentStep.color,
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div style={{ fontSize: 36 }}>{currentStep.icon}</div>
        <div>
          <div style={{ color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: 1, opacity: 0.8, textTransform: "uppercase" }}>
            Status atual
          </div>
          <div style={{ color: "#fff", fontSize: 20, fontWeight: 800, marginTop: 2 }}>
            {currentStep.label}
          </div>
          <div style={{ color: "#fff", fontSize: 12, opacity: 0.85, marginTop: 2 }}>
            {currentStep.desc}
          </div>
        </div>
      </div>

      <div style={{ padding: "24px" }}>
        {/* Order info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginBottom: 24,
          }}
        >
          {[
            { label: "Número do pedido", value: order.order_nsu || `#${order.id}`, mono: true },
            {
              label: "Total",
              value: `R$ ${(Number(order.total_price) / 100).toFixed(2)}`,
              mono: true,
            },
            {
              label: "Data do pedido",
              value: new Date(order.created_at).toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              }),
            },
            shipping?.carrier_name && { label: "Transportadora", value: shipping.carrier_name },
            shipping?.tracking_code && {
              label: "Código de rastreio",
              value: shipping.tracking_code,
              mono: true,
            },
            shipping?.estimated_delivery_days && {
              label: "Prazo estimado",
              value: `${shipping.estimated_delivery_days} dias úteis`,
            },
          ]
            .filter(Boolean)
            .map((info) => (
              <div
                key={info.label}
                style={{
                  background: "#f8fafc",
                  borderRadius: 10,
                  padding: "10px 14px",
                  border: "1px solid #f1f5f9",
                }}
              >
                <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  {info.label}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "#0f172a",
                    fontWeight: 600,
                    marginTop: 3,
                    fontFamily: info.mono ? "'IBM Plex Mono', monospace" : "inherit",
                  }}
                >
                  {info.value}
                </div>
              </div>
            ))}
        </div>

        {/* Timeline */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#94a3b8",
              textTransform: "uppercase",
              letterSpacing: 0.8,
              marginBottom: 16,
            }}
          >
            Acompanhamento
          </div>
          <Timeline currentStatus={shipping?.status || "CREATED"} />
        </div>

        {/* Items */}
        {items.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#94a3b8",
                textTransform: "uppercase",
                letterSpacing: 0.8,
                marginBottom: 10,
              }}
            >
              Itens do pedido
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 12px",
                    background: "#f8fafc",
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                >
                  <span style={{ color: "#334155" }}>
                    {item.product_name}{" "}
                    <span style={{ color: "#94a3b8" }}>× {item.quantity}</span>
                  </span>
                  <span
                    style={{
                      fontWeight: 700,
                      color: "#0f172a",
                      fontFamily: "'IBM Plex Mono', monospace",
                    }}
                  >
                    R$ {(item.unit_price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Address */}
        {address && Object.keys(address).length > 0 && (
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#94a3b8",
                textTransform: "uppercase",
                letterSpacing: 0.8,
                marginBottom: 8,
              }}
            >
              Endereço de entrega
            </div>
            <div
              style={{
                fontSize: 13,
                color: "#475569",
                lineHeight: 1.7,
                padding: "10px 14px",
                background: "#f8fafc",
                borderRadius: 10,
                border: "1px solid #f1f5f9",
              }}
            >
              📍{" "}
              {[address.street, address.number, address.complement, address.neighborhood, address.city, address.state, address.cep]
                .filter(Boolean)
                .join(", ")}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function OrderTracking({order_nsu}) {
  const [nsu, setNsu] = useState(order_nsu);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleTrack = async (e) => {
    e?.preventDefault();
    const trimmed = nsu.trim();
    if (!trimmed) return;

    setLoading(true);
    setResult(null);
    setError(null);

    const { data: orders, error: err } = await supabase
      .from("storeTest_orders")
      .select(`
        id, order_nsu, paymente_status, created_at, total_price,
        delivery_address, shipping_status,
        storetest_shipping (
          id, status, tracking_code, carrier_name,
          shipping_price, estimated_delivery_days, label_url
        ),
        storeTest_order_item (
          id, product_name, unit_price, quantity
        )
      `)
      .eq("order_nsu", trimmed)
      .limit(1);

    setLoading(false);

    if (err) {
      setError("Erro ao buscar pedido. Tente novamente.");
      return;
    }

    if (!orders || orders.length === 0) {
      setError("Nenhum pedido encontrado com esse número. Verifique e tente novamente.");
      return;
    }

    const order = orders[0];
    const shipping = order.storetest_shipping?.[0] || null;
    setResult({ order, shipping });
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=Sora:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
          fontFamily: "'Sora', sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "60px 20px",
        }}
      >
        {/* Logo / title */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>📦</div>
          <h1
            style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: 28,
              fontWeight: 800,
              color: "#fff",
              margin: 0,
              letterSpacing: -0.5,
            }}
          >
            Rastrear Pedido
          </h1>
          <p style={{ color: "#64748b", fontSize: 14, margin: "8px 0 0" }}>
            Informe o número do pedido para acompanhar sua entrega
          </p>
        </div>

        {/* Search box */}
        <div
          style={{
            width: "100%",
            maxWidth: 480,
            background: "#1e293b",
            borderRadius: 16,
            border: "1px solid #334155",
            padding: "24px",
            marginBottom: 24,
          }}
        >
          <label
            style={{
              display: "block",
              fontSize: 11,
              fontWeight: 700,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: 0.8,
              marginBottom: 8,
            }}
          >
            Número do pedido (NSU)
          </label>
          <div style={{ display: "flex", gap: 10 }}>
            <input
              value={nsu}
              onChange={(e) => setNsu(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              placeholder="Ex: ORD-2024-001"
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: 10,
                border: "1.5px solid #334155",
                background: "#0f172a",
                color: "#fff",
                fontSize: 14,
                fontFamily: "'IBM Plex Mono', monospace",
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
              onBlur={(e) => (e.target.style.borderColor = "#334155")}
            />
            <button
              onClick={handleTrack}
              disabled={loading || !nsu.trim()}
              style={{
                padding: "12px 20px",
                borderRadius: 10,
                background: "#6366f1",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 14,
                cursor: loading || !nsu.trim() ? "not-allowed" : "pointer",
                opacity: loading || !nsu.trim() ? 0.6 : 1,
                fontFamily: "'Sora', sans-serif",
                transition: "opacity 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {loading ? "⏳" : "🔍 Rastrear"}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              width: "100%",
              maxWidth: 480,
              background: "#fee2e2",
              borderRadius: 12,
              padding: "14px 18px",
              color: "#dc2626",
              fontSize: 13,
              fontWeight: 600,
              marginBottom: 24,
              border: "1px solid #fecaca",
              animation: "fadeUp 0.3s ease",
            }}
          >
            ❌ {error}
          </div>
        )}

        {/* Result */}
        {result && (
          <div style={{ width: "100%", maxWidth: 480 }}>
            <TrackingResult result={result} />
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
