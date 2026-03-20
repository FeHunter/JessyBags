import { useState } from "react";
import style from './ShippingCard.module.css'

// ─── Constants ────────────────────────────────────────────────────────────────
const SHIPPING_STEPS = [
  { key: "CREATED",          label: "Criado",             icon: "📦", color: "#6366f1" },
  { key: "READY_FOR_LABEL",  label: "Pronto p/ Etiqueta", icon: "🏷️", color: "#f59e0b" },
  { key: "LABEL_GENERATED",  label: "Etiqueta Gerada",    icon: "✅", color: "#3b82f6" },
  { key: "DELIVERED",        label: "Entregue",           icon: "🚚", color: "#10b981" },
];

const stepIndex = (key) => SHIPPING_STEPS.findIndex((s) => s.key === key);

const PAYMENT_BADGE = {
  processing: { label: "Processando", color: "#f59e0b", bg: "#fef3c7" },
  paid:        { label: "Pago",        color: "#059669", bg: "#d1fae5" },
  failed:      { label: "Falhou",      color: "#dc2626", bg: "#fee2e2" },
};

export function ShippingCard({ row, onOpenModal, updating }) {
    const order        = row.storeTest_orders || {};
    const items        = order.storeTest_order_item || [];
    const address      = order.delivery_address || {};
    const paymentBadge = PAYMENT_BADGE[order.paymente_status] || PAYMENT_BADGE.processing;
    const currentStep  = SHIPPING_STEPS.find((s) => s.key === row.status);
    const user         = row.user || null;
    const [expanded, setExpanded] = useState(false);

    return (
    <div
        style={{
        background: "#fff", borderRadius: 14,
        border: "1.5px solid #e2e8f0", overflow: "hidden",
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        }}
    >
        {/* Header */}
        <div
        onClick={() => setExpanded((v) => !v)}
        style={{
            padding: "14px 18px", display: "flex", alignItems: "center",
            justifyContent: "space-between", gap: 12, cursor: "pointer",
            borderBottom: expanded ? "1.5px solid #f1f5f9" : "none",
        }}
        >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Status icon */}
            <div
            style={{
                width: 38, height: 38, borderRadius: 10,
                background: currentStep ? `${currentStep.color}15` : "#f8fafc",
                border: `1.5px solid ${currentStep?.color || "#e2e8f0"}`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
            }}
            >
            {currentStep?.icon || "📦"}
            </div>
            <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
                #{row.order_nsu}
            </div>
            <div style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>
                {user?.name && <span style={{ marginRight: 6 }}>👤 {user.name} ·</span>}
                {new Date(row.created_at).toLocaleDateString("pt-BR")}
            </div>
            </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
            <span style={{ padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700, color: paymentBadge.color, background: paymentBadge.bg }}>
            {paymentBadge.label}
            </span>
            {currentStep && (
            <span style={{ padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700, color: currentStep.color, background: `${currentStep.color}15` }}>
                {currentStep.label}
            </span>
            )}
            <span style={{ color: "#94a3b8", fontSize: 13, display: "inline-block", transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
        </div>
        </div>

        {/* Expanded body */}
        {expanded && (
        <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Progress bar */}
            <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>
                Progresso do envio
            </div>
            <StepBar current={row.status} />
            </div>

            {/* Customer info */}
            {user && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#f8fafc", borderRadius: 10, border: "1px solid #f1f5f9" }}>
                {user.image_url ? (
                <img src={user.image_url} alt={user.name} style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
                ) : (
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👤</div>
                )}
                <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{user.name}</div>
                {user.phone && <div style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>📱 {user.phone}</div>}
                </div>
            </div>
            )}

            {/* Products */}
            {items.length > 0 && (
            <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>
                Produtos
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {items.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#334155", padding: "5px 10px", background: "#f8fafc", borderRadius: 7 }}>
                    <span>{item.product_name} × {item.quantity}</span>
                    <span style={{ fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace" }}>
                        R$ {(item.unit_price * item.quantity).toFixed(2)}
                    </span>
                    </div>
                ))}
                </div>
            </div>
            )}

            {/* Address */}
            {Object.keys(address).length > 0 && (
            <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                Endereço de entrega
                </div>
                <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.6, padding: "8px 10px", background: "#f8fafc", borderRadius: 7 }}>
                📍 {[address.street, address.number, address.complement, address.neighborhood, address.city, address.state, address.cep].filter(Boolean).join(", ")}
                </div>
            </div>
            )}

            {/* Shipping detail chips */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {row.carrier_name && (
                <div style={{ padding: "4px 10px", background: "#f1f5f9", borderRadius: 7, fontSize: 11, color: "#475569" }}>
                🚛 {row.carrier_name}
                </div>
            )}
            {row.shipping_service_code && (
                <div style={{ padding: "4px 10px", background: "#f1f5f9", borderRadius: 7, fontSize: 11, color: "#475569", fontFamily: "'IBM Plex Mono', monospace" }}>
                {row.shipping_service_code}
                </div>
            )}
            {row.estimated_delivery_days && (
                <div style={{ padding: "4px 10px", background: "#f1f5f9", borderRadius: 7, fontSize: 11, color: "#475569" }}>
                ⏱️ {row.estimated_delivery_days} dias úteis
                </div>
            )}
            {row.tracking_code && (
                <div style={{ padding: "4px 10px", background: "#f1f5f9", borderRadius: 7, fontSize: 11, color: "#475569", fontFamily: "'IBM Plex Mono', monospace" }}>
                📌 {row.tracking_code}
                </div>
            )}
            {row.label_url && (
                <a
                href={row.label_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{ padding: "4px 10px", background: "#eff6ff", borderRadius: 7, fontSize: 11, color: "#3b82f6", textDecoration: "none", fontWeight: 600 }}
                >
                🏷️ Ver etiqueta
                </a>
            )}
            {row.shipping_price && (
                <div style={{ padding: "4px 10px", background: "#f1f5f9", borderRadius: 7, fontSize: 11, color: "#475569" }}>
                💰 Frete: R$ {Number(row.shipping_price).toFixed(2)}
                </div>
            )}
            </div>

            {/* CTA */}
            <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 4 }}>
            {order.paymente_status !== "paid" ? (
                <span style={{ fontSize: 12, color: "#94a3b8" }}>⚠️ Aguardando confirmação de pagamento</span>
            ) : (
                <button
                disabled={updating === row.id}
                onClick={(e) => { e.stopPropagation(); onOpenModal(row); }}
                style={{
                    padding: "9px 20px", borderRadius: 9,
                    background: "#0f172a", color: "#fff", border: "none",
                    fontWeight: 700, fontSize: 13,
                    cursor: updating === row.id ? "not-allowed" : "pointer",
                    opacity: updating === row.id ? 0.6 : 1,
                    fontFamily: "'Sora', sans-serif",
                    display: "flex", alignItems: "center", gap: 6,
                    transition: "opacity 0.2s",
                }}
                >
                {updating === row.id ? "⏳ Salvando..." : "✏️ Alterar status"}
                </button>
            )}
            </div>
        </div>
        )}
    </div>
    );
}

function StepBar({ current }) {
  const currentIdx = stepIndex(current);
  console.log(currentIdx)
  return (
    <div style={{ display: "flex", alignItems: "flex-start", width: "100%" }}>
      {SHIPPING_STEPS.map((step, i) => {
        const done   = i <= currentIdx;
        const active = i === currentIdx;
        return (
          <div key={step.key} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div
                style={{
                  width: 26, height: 26, borderRadius: "50%",
                  background: done ? step.color : "#e2e8f0",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700,
                  color: done ? "#fff" : "#94a3b8",
                  border: active ? `2.5px solid ${step.color}` : "none",
                  boxShadow: active ? `0 0 0 3px ${step.color}22` : "none",
                  transition: "all 0.25s", flexShrink: 0,
                }}
              >
                {done && !active ? "✓" : step.icon}
              </div>
              <span style={{ fontSize: 9, color: done ? "#334155" : "#94a3b8", fontWeight: active ? 700 : 500, textAlign: "center", whiteSpace: "nowrap", lineHeight: 1.2 }}>
                {step.label}
              </span>
            </div>
            {i < SHIPPING_STEPS.length - 1 && (
              <div style={{ flex: 1, height: 2, marginBottom: 18, background: i < currentIdx ? step.color : "#e2e8f0", transition: "background 0.3s" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}