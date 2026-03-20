import { useState, useEffect, useCallback } from "react";
import { ShippingCard } from "./ShippingCard";
import { supabase } from "../../services/supabase/supabaseClient";
import { SelectOnTableWhere } from "../../services/supabase/supabaseActions";
import { StatusModal } from "./ShippingModal";

// ─── Constants ────────────────────────────────────────────────────────────────
const SHIPPING_STEPS = [
  { key: "CREATED",          label: "Criado",             icon: "📦", color: "#6366f1" },
  { key: "READY_FOR_LABEL",  label: "Pronto p/ Etiqueta", icon: "🏷️", color: "#f59e0b" },
  { key: "LABEL_GENERATED",  label: "Etiqueta Gerada",    icon: "✅", color: "#3b82f6" },
  { key: "DELIVERED",        label: "Entregue",           icon: "🚚", color: "#10b981" },
];

// Maps storetest_shipping.status → storeTest_orders.shipping_status
const SHIPPING_STATUS_MAP = {
  CREATED:         "pending",
  READY_FOR_LABEL: "pending",
  LABEL_GENERATED: "in transit",
  DELIVERED:       "delivered",
};

const stepIndex = (key) => SHIPPING_STEPS.findIndex((s) => s.key === key);

export default function SellerDeliveryPanel() {
  const [orders,     setOrders]    = useState([]);
  const [loading,  setLoading] = useState(true);
  const [error,    setError]   = useState(null);
  const [updating, setUpdating]= useState(null);
  const [filter,   setFilter]  = useState("all");
  const [search,   setSearch]  = useState("");
  const [modal,    setModal]   = useState(null); // shipping row
  // ── Filters ──
  const filtered = orders.filter((row) => {
    const order = row.storeTest_orders || {};
    const matchSearch =
      !search ||
      (row.order_nsu || "").toLowerCase().includes(search.toLowerCase()) ||
      (row.user?.name || "").toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;
    if (filter === "all")          return true;
    if (filter === "paid")         return order.paymente_status === "paid";
    if (filter === "pending_ship") return order.paymente_status === "paid" && row.status !== "DELIVERED";
    if (filter === "delivered")    return row.status === "DELIVERED";
    return true;
  });
  const counts = {
    all:          orders.length,
    paid:         orders.filter((r) => r.storeTest_orders?.paymente_status === "paid").length,
    pending_ship: orders.filter((r) => r.storeTest_orders?.paymente_status === "paid" && r.status !== "DELIVERED").length,
    delivered:    orders.filter((r) => r.status === "DELIVERED").length,
  };

  
  // FUNCTIONS
  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError(null);

    // Load data
    const data = await SelectOnTableWhere('storetest_shipping', '*, storeTest_orders(*)', '', '', false)
    if (data) {
        let loaded_orders = []
        let counter_status = {
            ready_label: [],
            delivered: [],
            not_paid: [],
            in_transit: []
        }
        for (const order of data){
            const user_data = await SelectOnTableWhere('storeTest_user', 'profile', 'user_uid', `${order.storeTest_orders.user_id}`, true)
            order.user = {
                name: user_data.profile.name,
                phone: user_data.profile.phone,
                image_url: user_data.profile.image_url,
            }
            loaded_orders.push(order)

            // Count status
            if (order.label_generated) {
                if ( ! counter_status.in_transit.includes(order.order_nsu)){
                    counter_status.in_transit.push(order.order_nsu)
                }
            }else if (order.status === 'READY_FOR_LABEL') {
                if ( ! counter_status.ready_label.includes(order.order_nsu)){
                    counter_status.ready_label.push(order.order_nsu)
                }
            }else if (order.status === 'DELIVERED') {
                if ( ! counter_status.delivered.includes(order.order_nsu)){
                    counter_status.delivered.push(order.order_nsu)
                }
            }else if (order.status === 'CREATED') {
                if ( ! counter_status.not_paid.includes(order.order_nsu)){
                    counter_status.not_paid.push(order.order_nsu)
                }
            }
        }
        console.log(loaded_orders)
        setOrders(loaded_orders);
        setLoading(false);
      }
  }, []);

  const handleConfirmStatus = async ({ newStatus, trackingCode, labelUrl }) => {
    const row = modal;
    setUpdating(row.id);
    try {
      const newIdx = stepIndex(newStatus);

      const shippingUpdate = {
        status:          newStatus,
        ready_for_label: newIdx >= stepIndex("READY_FOR_LABEL"),
        label_generated: newIdx >= stepIndex("LABEL_GENERATED"),
        updated_at:      new Date().toISOString(),
      };
      if (trackingCode.trim()) shippingUpdate.tracking_code = trackingCode.trim();
      if (labelUrl.trim())     shippingUpdate.label_url     = labelUrl.trim();

      const { error: shErr } = await supabase.from("storetest_shipping").update(shippingUpdate).eq("id", row.id);
      if (shErr) throw shErr;

      const { error: orErr } = await supabase.from("storeTest_orders").update({ shipping_status: SHIPPING_STATUS_MAP[newStatus] }).eq("id", row.order_id);
      if (orErr) throw orErr;

      setModal(null);
      await loadOrders();
    } catch (err) {
      // showToast(err.message || "Erro ao atualizar", "error");
    } finally {
      setUpdating(null);
    }
  };

  // USE EFFECT
  useEffect(() => { loadOrders(); }, [loadOrders]);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Sora', sans-serif", paddingBottom: 60 }}>

        {/* Modal */}
        {modal && (
          <StatusModal
            row={modal}
            stepIndex={stepIndex}
            SHIPPING_STEPS={SHIPPING_STEPS}
            onConfirm={handleConfirmStatus}
            onClose={() => setModal(null)}
            saving={updating === modal.id}
          />
        )}

        {/* Header */}
        <div style={{ background: "#0f172a", padding: "28px 32px 24px", borderBottom: "1px solid #1e293b" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 800, color: "#fff", margin: 0, letterSpacing: -0.5 }}>
                  Gestão de Entregas
                </h1>
                <p style={{ color: "#64748b", fontSize: 13, margin: "4px 0 0" }}>
                  Atualize o status de envio dos pedidos pagos
                </p>
              </div>
              <button
                onClick={loadOrders}
                style={{ padding: "8px 16px", borderRadius: 9, background: "#1e293b", color: "#94a3b8", border: "1px solid #334155", fontSize: 13, cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 600 }}
              >
                ↻ Atualizar
              </button>
            </div>

            <div style={{ display: "flex", gap: 16, marginTop: 20, flexWrap: "wrap" }}>
              {[
                { label: "Total",             value: counts.all,          color: "#94a3b8" },
                { label: "Pagos",             value: counts.paid,         color: "#34d399" },
                { label: "Aguardando envio",  value: counts.pending_ship, color: "#fbbf24" },
                { label: "Entregues",         value: counts.delivered,    color: "#60a5fa" },
              ].map((s) => (
                <div key={s.label} style={{ background: "#1e293b", borderRadius: 10, padding: "10px 16px", border: "1px solid #334155" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: s.color, fontFamily: "'IBM Plex Mono', monospace" }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "20px 32px 0" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <input
              placeholder="Buscar por NSU ou nome..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: "9px 14px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, fontFamily: "'Sora', sans-serif", outline: "none", width: 220, background: "#fff", color: "#0f172a" }}
            />
            {[
              { key: "all",          label: "Todos" },
              { key: "paid",         label: "Pagos" },
              { key: "pending_ship", label: "Para enviar" },
              { key: "delivered",    label: "Entregues" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                style={{
                  padding: "8px 14px", borderRadius: 9, border: "1.5px solid",
                  borderColor: filter === tab.key ? "#0f172a" : "#e2e8f0",
                  background:  filter === tab.key ? "#0f172a" : "#fff",
                  color:       filter === tab.key ? "#fff" : "#64748b",
                  fontFamily: "'Sora', sans-serif", fontWeight: 600,
                  fontSize: 12, cursor: "pointer", transition: "all 0.15s",
                }}
              >
                {tab.label} ({counts[tab.key]})
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "16px 32px 0" }}>
          {loading ? (
            <div style={{ textAlign: "center", padding: 60, color: "#94a3b8", fontSize: 14 }}>⏳ Carregando...</div>
          ) : error ? (
            <div style={{ textAlign: "center", padding: 40, color: "#dc2626", fontSize: 14 }}>❌ {error}</div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: 60, color: "#94a3b8", fontSize: 14 }}>Nenhum pedido encontrado.</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map((row) => (
                <ShippingCard
                  key={row.id}
                  row={row}
                  onOpenModal={setModal}
                  updating={updating}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slideIn { from { transform: translateX(20px); opacity: 0; } to { transform: none; opacity: 1; } }
        @keyframes fadeIn  { from { opacity: 0; }                              to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); }             to { transform: none; } }
      `}</style>
    </>
  );
}
