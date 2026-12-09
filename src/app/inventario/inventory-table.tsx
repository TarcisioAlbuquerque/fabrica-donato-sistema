"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Product = { id: string; line: "talitas" | "grisines"; flavor: string; package_weight_g: number; units_per_box: number; is_active: boolean };
type Balance = { product_id: string; closed_boxes: number; loose_packages: number; reserved_packages: number; updated_at: string };
type Props = { products: Product[]; balances: Balance[]; canAdjust: boolean };

export default function InventoryTable({ products, balances, canAdjust }: Props) {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [boxes, setBoxes] = useState("0");
  const [loose, setLoose] = useState("0");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const balanceByProduct = useMemo(() => new Map<string, Balance>(balances.map(item => [item.product_id, item] as const)), [balances]);
  const selectedProduct = products.find(item => item.id === selected);
  const selectedBalance = selected ? balanceByProduct.get(selected) : undefined;

  async function submitAdjustment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedProduct) return;
    const boxesDelta = Number(boxes);
    const looseDelta = Number(loose);
    if (!Number.isInteger(boxesDelta) || !Number.isInteger(looseDelta) || !reason.trim()) {
      setError("Ingresá cantidades enteras y un motivo.");
      return;
    }
    let movementType: "count_adjustment" | "opening_balance" | "box_opening" = selectedBalance ? "count_adjustment" : "opening_balance";
    if (!selectedBalance && (boxesDelta < 0 || looseDelta < 0)) {
      setError("El conteo inicial no puede ser negativo.");
      return;
    }
    if (selectedBalance && boxesDelta === 0 && looseDelta === 0) {
      setError("El ajuste debe modificar al menos una cantidad.");
      return;
    }
    const packagesDelta = boxesDelta * selectedProduct.units_per_box + looseDelta;
    if (selectedBalance && packagesDelta === 0) {
      if (boxesDelta === -1 && looseDelta === selectedProduct.units_per_box) movementType = "box_opening";
      else { setError("Para abrir una caja, ingresá -1 caja y el equivalente exacto de paquetes sueltos."); return; }
    }
    setLoading(true); setError(""); setSuccess("");
    const supabase = createClient();
    const { error: rpcError } = await supabase.rpc("record_inventory_movement", {
      p_product_id: selectedProduct.id,
      p_movement_type: movementType,
      p_packages_delta: packagesDelta,
      p_boxes_delta: boxesDelta,
      p_loose_delta: looseDelta,
      p_reserved_delta: 0,
      p_reason: reason.trim(),
      p_reference_type: null,
      p_reference_id: null,
      p_notes: null,
    });
    setLoading(false);
    if (rpcError) { setError(rpcError.code === "42501" ? "No tenés permiso para realizar este movimiento." : "No se pudo registrar. Revisá el conteo, las reservas y que el stock no quede negativo."); return; }
    setSuccess("Movimiento registrado correctamente.");
    setSelected(null); setBoxes("0"); setLoose("0"); setReason("");
    router.refresh();
  }

  return <section className="inventory-content">
    <div className="inventory-summary"><div><strong>{products.length}</strong><span>Productos activos</span></div><div><strong>{products.filter(product => balanceByProduct.has(product.id)).length}</strong><span>Productos con conteo</span></div><div><strong>{products.filter(product => !balanceByProduct.has(product.id)).length}</strong><span>Pendientes de conteo</span></div></div>
    {success && <p className="inventory-success" role="status">{success}</p>}
    <div className="inventory-table-wrap"><table className="inventory-table">
      <thead><tr><th>Producto</th><th>Presentación</th><th>Cajas cerradas</th><th>Paquetes sueltos</th><th>Reservados</th><th>Disponibles</th><th>Estado</th>{canAdjust && <th></th>}</tr></thead>
      <tbody>{products.map(product => {
        const balance = balanceByProduct.get(product.id);
        const total = balance ? balance.closed_boxes * product.units_per_box + balance.loose_packages : null;
        const available = total === null ? null : total - balance!.reserved_packages;
        return <tr key={product.id}>
          <td><strong>{product.flavor}</strong><small>{product.line === "talitas" ? "Talitas" : "Grisines"}</small></td>
          <td>{product.package_weight_g} g · {product.units_per_box}/caja</td>
          <td>{balance ? balance.closed_boxes : "—"}</td>
          <td>{balance ? balance.loose_packages : "—"}</td>
          <td>{balance ? balance.reserved_packages : "—"}</td>
          <td>{available === null ? "—" : available.toLocaleString("es-AR")}</td>
          <td><span className={balance ? "inventory-status known" : "inventory-status pending"}>{balance ? "Conteo registrado" : "Sin conteo inicial"}</span></td>
          {canAdjust && <td><button className="inventory-action" type="button" onClick={() => { setSelected(selected === product.id ? null : product.id); setBoxes("0"); setLoose("0"); setReason(""); setError(""); }}>{balance ? "Ajustar" : "Cargar conteo"}</button></td>}
        </tr>;
      })}</tbody>
    </table></div>
    {selectedProduct && <form className="inventory-adjust-form" onSubmit={submitAdjustment}>
      <div><span className="eyebrow">{selectedBalance ? "AJUSTE DE CONTEO" : "SALDO INICIAL"}</span><h2>{selectedProduct.flavor}</h2><p>{selectedBalance ? "Ingresá la diferencia respecto del saldo registrado. Usá valores negativos para descontar; para abrir una caja, ingresá -1 caja y su equivalente en paquetes sueltos." : "Ingresá el conteo físico inicial. No se aceptan cantidades negativas."}</p></div>
      <label>Cajas {selectedBalance ? "(+ / −)" : ""}<input type="number" step="1" value={boxes} onChange={event => setBoxes(event.target.value)} required /></label>
      <label>Paquetes sueltos {selectedBalance ? "(+ / −)" : ""}<input type="number" step="1" value={loose} onChange={event => setLoose(event.target.value)} required /></label>
      <label className="inventory-reason">Motivo<input value={reason} onChange={event => setReason(event.target.value)} minLength={3} maxLength={240} placeholder="Ej.: conteo físico de apertura" required /></label>
      {error && <p className="inventory-error" role="alert">{error}</p>}
      <div className="inventory-form-actions"><button className="inventory-cancel" type="button" onClick={() => setSelected(null)}>Cancelar</button><button className="inventory-submit" type="submit" disabled={loading}>{loading ? "Guardando…" : "Registrar movimiento"}</button></div>
    </form>}
    {!canAdjust && <p className="inventory-footnote">Tu perfil tiene acceso de consulta. Los ajustes están habilitados solo para Administración e Inventario.</p>}
  </section>;
}
