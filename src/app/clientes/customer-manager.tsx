"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Customer = { id: string; first_name: string; last_name: string; business_name: string | null; phone: string; locality: string | null; grisines_authorized: boolean; is_active: boolean };
type Address = { id: string; customer_id: string; label: string | null; address: string; locality: string; notes: string | null };
type Props = { customers: Customer[]; addresses: Address[]; isAdmin: boolean; canManage: boolean };

export default function CustomerManager({ customers, addresses, isAdmin, canManage }: Props) {
  const router = useRouter();
  const [showNew, setShowNew] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [firstName,setFirstName]=useState(""); const [lastName,setLastName]=useState("");
  const [businessName,setBusinessName]=useState(""); const [phone,setPhone]=useState(""); const [locality,setLocality]=useState("");
  const [grisines,setGrisines]=useState(false);
  const [label,setLabel]=useState(""); const [address,setAddress]=useState(""); const [addressLocality,setAddressLocality]=useState(""); const [notes,setNotes]=useState("");
  const [error,setError]=useState(""); const [success,setSuccess]=useState(""); const [loading,setLoading]=useState(false);
  const addressesByCustomer=useMemo(()=>addresses.reduce((map,item)=>{const current=map.get(item.customer_id)||[];map.set(item.customer_id,[...current,item]);return map;},new Map<string,Address[]>()),[addresses]);

  async function createCustomer(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");setSuccess("");setLoading(true);
    const supabase=createClient();
    const {error:dbError}=await supabase.from("customers").insert({
      first_name:firstName.trim(),last_name:lastName.trim(),business_name:businessName.trim()||null,
      phone:phone.trim(),locality:locality.trim()||null,grisines_authorized:isAdmin&&grisines,
    });
    setLoading(false);
    if(dbError){setError(dbError.code==="23505"?"Ya existe un cliente con ese teléfono.":"No se pudo guardar el cliente. Revisá los datos y los permisos.");return;}
    setSuccess("Cliente creado.");setShowNew(false);setFirstName("");setLastName("");setBusinessName("");setPhone("");setLocality("");setGrisines(false);router.refresh();
  }

  async function addAddress(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(!selected)return;setError("");setSuccess("");setLoading(true);
    const supabase=createClient();
    const {error:dbError}=await supabase.from("customer_addresses").insert({customer_id:selected,label:label.trim()||null,address:address.trim(),locality:addressLocality.trim(),notes:notes.trim()||null});
    setLoading(false);
    if(dbError){setError("No se pudo guardar la dirección. Revisá los datos y los permisos.");return;}
    setSuccess("Dirección agregada.");setLabel("");setAddress("");setAddressLocality("");setNotes("");router.refresh();
  }

  async function toggleGrisines(customer:Customer){
    setError("");setSuccess("");setLoading(true);
    const supabase=createClient();
    const {error:dbError}=await supabase.from("customers").update({grisines_authorized:!customer.grisines_authorized}).eq("id",customer.id);
    setLoading(false);
    if(dbError){setError("No se pudo cambiar la autorización. Solo Administración puede hacerlo.");return;}
    setSuccess("Autorización actualizada.");router.refresh();
  }

  return <section className="customer-content">
    <div className="customer-toolbar"><div className="inventory-summary customer-summary"><div><strong>{customers.length}</strong><span>Clientes registrados</span></div><div><strong>{customers.filter(c=>c.is_active).length}</strong><span>Activos</span></div><div><strong>{customers.filter(c=>c.grisines_authorized).length}</strong><span>Autorizados para grisines</span></div></div>{canManage&&<button className="inventory-submit" onClick={()=>setShowNew(!showNew)} type="button">{showNew?"Cerrar":"Nuevo cliente"}</button>}</div>
    {success&&<p className="inventory-success" role="status">{success}</p>}{error&&<p className="inventory-error" role="alert">{error}</p>}
    {showNew&&<form className="customer-form" onSubmit={createCustomer}>
      <h2>Registrar cliente</h2>
      <label>Nombre<input value={firstName} onChange={e=>setFirstName(e.target.value)} required maxLength={100}/></label>
      <label>Apellido<input value={lastName} onChange={e=>setLastName(e.target.value)} required maxLength={100}/></label>
      <label>Nombre comercial<input value={businessName} onChange={e=>setBusinessName(e.target.value)} maxLength={150}/></label>
      <label>Teléfono<input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} required maxLength={40}/></label>
      <label>Localidad<input value={locality} onChange={e=>setLocality(e.target.value)} maxLength={120}/></label>
      {isAdmin&&<label className="customer-check"><input type="checkbox" checked={grisines} onChange={e=>setGrisines(e.target.checked)}/> Autorizar compra de grisines</label>}
      <button className="inventory-submit" type="submit" disabled={loading}>{loading?"Guardando…":"Guardar cliente"}</button>
    </form>}
    <div className="customer-list">{customers.map(customer=><article className="customer-card" key={customer.id}>
      <div className="customer-card-head"><div><h2>{customer.business_name||customer.first_name+" "+customer.last_name}</h2><p>{customer.business_name?customer.first_name+" "+customer.last_name+" · ":""}{customer.phone}</p></div><span className={customer.is_active?"inventory-status known":"inventory-status pending"}>{customer.is_active?"Activo":"Inactivo"}</span></div>
      <div className="customer-meta"><span>{customer.locality||"Localidad no informada"}</span><span className={customer.grisines_authorized?"inventory-status known":"inventory-status pending"}>{customer.grisines_authorized?"Grisines autorizados":"Solo talitas"}</span></div>
      {isAdmin&&<button className="customer-permission" type="button" disabled={loading} onClick={()=>toggleGrisines(customer)}>{customer.grisines_authorized?"Retirar autorización":"Autorizar grisines"}</button>}
      <div className="customer-addresses"><strong>Direcciones</strong>{(addressesByCustomer.get(customer.id)||[]).map(item=><div key={item.id}><span>{item.label||"Dirección"}:</span> {item.address}, {item.locality}</div>)}{(addressesByCustomer.get(customer.id)||[]).length===0&&<p>Sin direcciones registradas.</p>}</div>
      {canManage&&<button className="customer-address-toggle" type="button" onClick={()=>{setSelected(selected===customer.id?null:customer.id);setError("");}}>+ Agregar dirección</button>}
      {selected===customer.id&&<form className="customer-address-form" onSubmit={addAddress}>
        <label>Etiqueta<input value={label} onChange={e=>setLabel(e.target.value)} placeholder="Local, depósito, etc."/></label>
        <label>Dirección<input value={address} onChange={e=>setAddress(e.target.value)} required/></label>
        <label>Localidad<input value={addressLocality} onChange={e=>setAddressLocality(e.target.value)} required/></label>
        <label>Notas<input value={notes} onChange={e=>setNotes(e.target.value)}/></label>
        <button className="inventory-submit" type="submit" disabled={loading}>{loading?"Guardando…":"Guardar dirección"}</button>
      </form>}
    </article>)}</div>
    {!customers.length&&<p className="inventory-footnote">Todavía no hay clientes cargados.</p>}
  </section>;
}
