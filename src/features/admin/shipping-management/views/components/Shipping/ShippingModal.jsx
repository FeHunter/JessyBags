import { useState } from "react";

const formatDateToInput = (date) => {
  // Converte date to input valid date
    if (!date) return ""
    const d = new Date(date)
    return d.toISOString().split("T")[0]
  }

export function StatusModal({ row, stepIndex, SHIPPING_STEPS, onConfirm, onClose, saving }) {
  const currentIdx   = stepIndex(row.status);
  const [selectedKey, setSelectedKey] = useState(row.status);
  const [trackingCode, setTrackingCode] = useState(row.tracking_code || "");
  const [labelUrl, setLabelUrl] = useState(row.label_url || "");
  const [trackUrl, setTrackUrl] = useState(row.tracking_url || "");
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState( formatDateToInput(row.estimated_delivery_date) || "");

  const selectedIdx  = stepIndex(selectedKey);
  const isRevert     = selectedIdx < currentIdx;
  const unchanged    = selectedIdx === currentIdx;
  const selectedStep = SHIPPING_STEPS[selectedIdx];
  const showTracking = selectedIdx >= stepIndex("LABEL_GENERATED");

  const inputStyle = {
    width: "100%", padding: "10px 13px", borderRadius: 9,
    border: "1.5px solid #e2e8f0", fontSize: 13,
    fontFamily: "'IBM Plex Mono', monospace", outline: "none",
    background: "#f8fafc", color: "#0f172a",
    boxSizing: "border-box", transition: "border-color 0.2s",
  };

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(15,23,42,0.55)",
          backdropFilter: "blur(3px)",
          animation: "fadeIn 0.2s ease",
        }}
      />
      <div
        style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 1001,
          background: "#fff", borderRadius: "20px 20px 0 0",
          padding: "0 24px 40px",
          boxShadow: "0 -8px 40px rgba(0,0,0,0.15)",
          animation: "slideUp 0.3s cubic-bezier(.22,.68,0,1.2)",
          maxWidth: 560, margin: "0 auto",
        }}
      >
        {/* Handle */}
        <div style={{ width: 40, height: 4, borderRadius: 99, background: "#e2e8f0", margin: "16px auto 24px" }} />

        {/* Title */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: "#0f172a", fontFamily: "'Sora', sans-serif" }}>
            Alterar status do envio
          </div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 3, fontFamily: "'IBM Plex Mono', monospace" }}>
            Pedido #{row.order_nsu}
          </div>
        </div>

        {/* Step selector */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.7, marginBottom: 10 }}>
            Selecione o novo status
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {SHIPPING_STEPS.map((step) => {
              const isCurrent  = step.key === row.status;
              const isSelected = step.key === selectedKey;
              return (
                <button
                  key={step.key}
                  onClick={() => setSelectedKey(step.key)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "11px 14px", borderRadius: 11,
                    border: `2px solid ${isSelected ? step.color : "#e2e8f0"}`,
                    background: isSelected ? `${step.color}12` : "#fafafa",
                    cursor: "pointer", textAlign: "left",
                    transition: "all 0.15s", fontFamily: "'Sora', sans-serif",
                  }}
                >
                  <span style={{ fontSize: 20, lineHeight: 1 }}>{step.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: isSelected ? step.color : "#334155" }}>
                      {step.label}
                    </div>
                    {isCurrent && (
                      <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 1 }}>status atual</div>
                    )}
                  </div>
                  {isSelected && <span style={{ color: step.color, fontSize: 16, fontWeight: 800 }}>✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tracking fields */}
        {showTracking && (
          <div
            style={{
              marginBottom: 20, padding: 16,
              background: "#f8fafc", borderRadius: 12,
              border: "1.5px solid #e2e8f0",
              display: "flex", flexDirection: "column", gap: 12,
              animation: "fadeIn 0.2s ease",
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.7 }}>
              Informações de rastreio
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#475569", display: "block", marginBottom: 5 }}>
                Código de rastreio
              </label>
              <input
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Ex: BR123456789BR"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                onBlur={(e)  => (e.target.style.borderColor = "#e2e8f0")}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#475569", display: "block", marginBottom: 5 }}>
                URL da etiqueta
              </label>
              <input
                value={labelUrl}
                onChange={(e) => setLabelUrl(e.target.value)}
                placeholder="https://..."
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                onBlur={(e)  => (e.target.style.borderColor = "#e2e8f0")}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#475569", display: "block", marginBottom: 5 }}>
                URL de Rastreio
              </label>
              <input
                value={trackUrl}
                onChange={(e) => setTrackUrl(e.target.value)}
                placeholder="https://..."
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                onBlur={(e)  => (e.target.style.borderColor = "#e2e8f0")}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#475569", display: "block", marginBottom: 5 }}>
                Data Estimada para entrega
              </label>
              <input
                value={estimatedDeliveryDate}
                onChange={(e) => setEstimatedDeliveryDate(e.target.value)}
                type="date"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                onBlur={(e)  => (e.target.style.borderColor = "#e2e8f0")}
              />
            </div>
          </div>
        )}

        {/* Revert warning */}
        {isRevert && (
          <div style={{ marginBottom: 16, padding: "10px 14px", background: "#fef3c7", borderRadius: 9, border: "1px solid #fde68a", fontSize: 12, color: "#92400e", fontWeight: 600 }}>
            ⚠️ Você está revertendo para uma etapa anterior.
          </div>
        )}

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onClose}
            style={{ flex: 1, padding: "12px", borderRadius: 11, border: "1.5px solid #e2e8f0", background: "#fff", color: "#64748b", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}
          >
            Cancelar
          </button>
          <button
            disabled={saving || unchanged}
            onClick={() => onConfirm({ newStatus: selectedKey, trackingCode, labelUrl, trackUrl, estimatedDeliveryDate })}
            style={{
              flex: 2, padding: "12px", borderRadius: 11, border: "none",
              background: unchanged ? "#e2e8f0" : isRevert ? "#f59e0b" : selectedStep.color,
              color: unchanged ? "#94a3b8" : "#fff",
              fontWeight: 700, fontSize: 14,
              cursor: saving || unchanged ? "not-allowed" : "pointer",
              opacity: saving ? 0.7 : 1,
              fontFamily: "'Sora', sans-serif", transition: "all 0.2s",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            {saving
              ? "⏳ Salvando..."
              : unchanged
              ? "Sem alteração"
              : `${isRevert ? "↩ Reverter" : "→ Confirmar"} para ${selectedStep.label}`}
          </button>
        </div>
      </div>
    </>
  );
}