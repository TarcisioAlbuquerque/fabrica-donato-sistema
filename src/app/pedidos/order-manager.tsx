"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Customer={id:string;first_name:string;last_name:string;business_name:string|null;grisines_authorized:boolean;is_active:boolean};
type Address={id:string;customer_id:string;label:string|null;address:string;locality:string};
type Product={id:string;line:"talitas"|"grisines";flavor:string;package_weight_g:number;units_per_box:number;is_active:boolean};
type Order={id:string;order_number:number;customer_id:string;status:string;fulfillment:"delivery"|"pickup";requested_date:string|null;confirmed_date:string|null;created_at:string};
type OrderItem={id:string;order_id:string;product_id:string;boxes:number;units_per_box_snapshot:number;loose_packages:number;total_packages:number};
type Reservation={order_item_id:string;reserved_packages:number};
type OrderItemWithReservation=OrderItem & {reservedPackages:number};
type Props={orders:Order[];customers:Customer[];addresses:Address[];products:Product[];orderItems:OrderItem[];reservations:Reservation[];canCreate:boolean;isAdmin:boolean};
type Item={productId:string;boxes:string;loose:string};
const statusLabels:Record<string,string>={received:"Recibido",review:"En revisión",confirmed:"Confirmado",waiting_production:"Esperando producción",preparing:"En preparación",ready:"Listo",pending_delivery:"Pendiente de entrega",partially_delivered:"Entrega parcial",delivered:"Entregado",cancelled:"Cancelado"};

function ReservationEditor({orderId,items,productNames,isAdmin,status}:{orderId:string;items:OrderItemWithReservation[];productNames:Map<string,string>;isAdmin:boolean;status:string}){
  const router=useRouter();
  const [values,setValues]=useState<Record<string,string>>(()=>Object.fromEntries(items.map(item=>[item.id,String(item.reservedPackages)])));
  const [error,setError]=useState("");const [success,setSuccess]=useState("");const [loading,setLoading]=useState(false);
  const editable=isAdmin&&["confirmed","waiting_production"].includes(status);
  const total=items.reduce((sum,item)=>sum+item.total_packages,0);
  const reserved=items.reduce((sum,item)=>sum+item.reservedPackages,0);
  if(!items.length)return null;

  async function save(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");setSuccess("");
    const allocations=items.map(item=>({order_item_id:item.id,reserved_packages:Number(values[item.id])}));
    if(allocations.some((item,index)=>!Number.isInteger(item.reserved_packages)||item.reserved_packages<0||item.reserved_packages>items[index].total_packages)){
      setError("Cada reserva debe ser un número entero entre cero y la cantidad solicitada.");return;
    }
    setLoading(true);const supabase=createClient();
    const {error:rpcError}=await supabase.rpc("set_order_reservations",{p_order_id:orderId,p_allocations:allocations});
    setLoading(false);
    if(rpcError){setError("No se pudieron actualizar las reservas. Revisá el stock disponible y las cantidades.");return;}
    setSuccess("Reservas actualizadas.");router.refresh();
  }

  return <section className="reservation-panel">
    <div className="reservation-heading"><strong>Asignación de reservas</strong><span>{reserved.toLocaleString("es-AR")} / {total.toLocaleString("es-AR")} paquetes</span></div>
    {editable?<form onSubmit={save}>
      {items.map(item=><label className="reservation-line" key={item.id}><span>{productNames.get(item.product_id)||"Producto"}<small>Solicitados: {item.total_packages.toLocaleString("es-AR")}</small></span><input type="number" min="0" max={item.total_packages} step="1" value={values[item.id]??"0"} onChange={event=>setValues(current=>({...current,[item.id]:event.target.value}))}/></label>)}
      {error&&<p className="inventory-error" role="alert">{error}</p>}{success&&<p className="inventory-success" role="status">{success}</p>}
      <button className="inventory-submit" type="submit" disabled={loading}>{loading?"Guardando…":"Guardar reservas"}</button>
    </form>:<div className="reservation-readonly">{items.map(item=><p key={item.id}>{productNames.get(item.product_id)||"Producto"}: {item.reservedPackages} / {item.total_packages} reservados</p>)}</div>}
  </section>;
}

export default function OrderManager({orders,customers,addresses,products,orderItems,reservations,canCreate,isAdmin}:Props){
  const router=useRouter();
  const [showForm,setShowForm]=useState(false);
  const [customerId,setCustomerId]=useState("");
  const [fulfillment,setFulfillment]=useState<"delivery"|"pickup">("delivery");
  const [addressId,setAddressId]=useState("");
  const [requestedDate,setRequestedDate]=useState("");
  const [customerNote,setCustomerNote]=useState("");
  const [items,setItems]=useState<Item[]>([{productId:"",boxes:"0",loose:"0"}]);
  const [error,setError]=useState("");const [success,setSuccess]=useState("");const [loading,setLoading]=useState(false);
  const customer=customers.find(item=>item.id===customerId);
  const customerAddresses=useMemo(()=>addresses.filter(item=>item.customer_id===customerId),[addresses,customerId]);
  const availableProducts=products.filter(item=>item.is_active&&(item.line==="talitas"||customer?.grisines_authorized));
  const customerName=(id:string)=>{const c=customers.find(item=>item.id===id);return c?(c.business_name||c.first_name+" "+c.last_name):"Cliente"};
  const productNames=new Map<string,string>(products.map(product=>[product.id,product.flavor+" · "+(product.line==="talitas"?"Talitas":"Grisines")] as const));
  const reservationsByItem=new Map<string,number>(reservations.map(item=>[item.order_item_id,item.reserved_packages] as const));
  const itemsByOrder=new Map<string,OrderItemWithReservation[]>();
  for(const item of orderItems){const current=itemsByOrder.get(item.order_id)||[];current.push({...item,reservedPackages:reservationsByItem.get(item.id)||0});itemsByOrder.set(item.order_id,current);}

  function updateItem(index:number,field:keyof Item,value:string){setItems(current=>current.map((item,i)=>i===index?{...item,[field]:value}:item));}
  function addItem(){setItems(current=>[...current,{productId:"",boxes:"0",loose:"0"}]);}
  function removeItem(index:number){setItems(current=>current.length===1?current:current.filter((_,i)=>i!==index));}

  async function createOrder(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");setSuccess("");
    if(!customerId){setError("Seleccioná un cliente.");return;}
    if(fulfillment==="delivery"&&!addressId){setError("Seleccioná la dirección de entrega.");return;}
    const payload=items.map(item=>({product_id:item.productId,boxes:Number(item.boxes),loose_packages:Number(item.loose)}));
    if(payload.some(item=>!item.product_id||!Number.isInteger(item.boxes)||!Number.isInteger(item.loose_packages)||item.boxes<0||item.loose_packages<0||(item.boxes===0&&item.loose_packages===0))){setError("Completá cada producto con una cantidad válida de cajas o paquetes sueltos.");return;}
    if(new Set(payload.map(item=>item.product_id)).size!==payload.length){setError("No repitas productos; consolidá las cantidades en un solo renglón.");return;}
    setLoading(true);const supabase=createClient();
    const {error:rpcError}=await supabase.rpc("create_internal_order",{p_customer_id:customerId,p_fulfillment:fulfillment,p_address_id:fulfillment==="delivery"?addressId:null,p_requested_date:requestedDate||null,p_customer_note:customerNote.trim()||null,p_items:payload});
    setLoading(false);
    if(rpcError){setError(rpcError.code==="42501"?"El cliente no tiene autorización para uno de los productos o tu perfil no puede registrar pedidos.":"No se pudo registrar el pedido. Revisá el cliente, la dirección y las cantidades.");return;}
    setSuccess("Pedido recibido y registrado.");setShowForm(false);setCustomerId("");setAddressId("");setRequestedDate("");setCustomerNote("");setItems([{productId:"",boxes:"0",loose:"0"}]);router.refresh();
  }

  async function confirmOrder(orderId:string){
    setLoading(true);setError("");setSuccess("");const supabase=createClient();
    const {error:rpcError}=await supabase.rpc("confirm_internal_order",{p_order_id:orderId});
    setLoading(false);
    if(rpcError){setError("No se pudo confirmar el pedido. Verificá que siga en estado Recibido o En revisión.");return;}
    setSuccess("Pedido confirmado. Administración debe asignar las reservas.");router.refresh();
  }

  async function cancelOrder(orderId:string){
    if(!window.confirm("¿Cancelar este pedido? Las reservas se liberarán, pero el stock físico no cambiará."))return;
    setLoading(true);setError("");setSuccess("");const supabase=createClient();
    const {error:rpcError}=await supabase.rpc("cancel_internal_order",{p_order_id:orderId});
    setLoading(false);
    if(rpcError){setError("No se pudo cancelar. Si el pedido salió de fábrica, primero debe regresar y ser evaluado.");return;}
    setSuccess("Pedido cancelado y reservas liberadas. El stock físico no fue modificado.");router.refresh();
  }

  return <section className="order-content">
    <div className="order-toolbar"><div className="inventory-summary"><div><strong>{orders.length}</strong><span>Pedidos recientes</span></div><div><strong>{orders.filter(o=>["received","review"].includes(o.status)).length}</strong><span>Pendientes de revisión</span></div><div><strong>{orders.filter(o=>["confirmed","waiting_production"].includes(o.status)).length}</strong><span>Confirmados / producción</span></div></div>{canCreate&&<button className="inventory-submit" type="button" onClick={()=>{setShowForm(!showForm);setError("");}}>{showForm?"Cerrar":"Nuevo pedido"}</button>}</div>
    {success&&<p className="inventory-success" role="status">{success}</p>}{error&&<p className="inventory-error" role="alert">{error}</p>}
    {showForm&&<form className="order-form" onSubmit={createOrder}>
      <div className="order-form-title"><span className="eyebrow">NUEVO PEDIDO</span><h2>Registrar pedido</h2><p>La fecha solicitada queda pendiente de confirmación de Donatto.</p></div>
      <label>Cliente<select value={customerId} onChange={e=>{setCustomerId(e.target.value);setAddressId("");}} required><option value="">Seleccionar cliente…</option>{customers.filter(c=>c.is_active).map(c=><option key={c.id} value={c.id}>{c.business_name||c.first_name+" "+c.last_name}</option>)}</select></label>
      <label>Modalidad<select value={fulfillment} onChange={e=>{setFulfillment(e.target.value as "delivery"|"pickup");setAddressId("");}}><option value="delivery">Entrega</option><option value="pickup">Retiro en fábrica</option></select></label>
      {fulfillment==="delivery"&&<label>Dirección<select value={addressId} onChange={e=>setAddressId(e.target.value)} required><option value="">Seleccionar dirección…</option>{customerAddresses.map(a=><option key={a.id} value={a.id}>{a.label?a.label+" · ":""}{a.address}, {a.locality}</option>)}</select></label>}
      <label>Fecha solicitada<input type="date" value={requestedDate} onChange={e=>setRequestedDate(e.target.value)}/></label>
      <div className="order-lines"><div className="order-lines-head"><strong>Productos</strong><button type="button" onClick={addItem}>+ Agregar producto</button></div>
        {items.map((item,index)=><div className="order-line" key={index}>
          <label>Producto<select value={item.productId} onChange={e=>updateItem(index,"productId",e.target.value)} required><option value="">Seleccionar…</option>{availableProducts.map(p=><option key={p.id} value={p.id}>{p.flavor} · {p.line==="talitas"?"Talitas":"Grisines"} ({p.units_per_box}/caja)</option>)}</select></label>
          <label>Cajas<input type="number" min="0" step="1" value={item.boxes} onChange={e=>updateItem(index,"boxes",e.target.value)}/></label>
          <label>Paquetes sueltos<input type="number" min="0" step="1" value={item.loose} onChange={e=>updateItem(index,"loose",e.target.value)}/></label>
          <button type="button" className="order-remove" disabled={items.length===1} onClick={()=>removeItem(index)}>Quitar</button>
        </div>)}
      </div>
      <label className="order-note">Observaciones del cliente<textarea value={customerNote} onChange={e=>setCustomerNote(e.target.value)} maxLength={1000}/></label>
      <div className="order-form-actions"><button type="button" className="inventory-cancel" onClick={()=>setShowForm(false)}>Cancelar</button><button className="inventory-submit" type="submit" disabled={loading}>{loading?"Registrando…":"Registrar pedido"}</button></div>
    </form>}
    <div className="order-list">{orders.map(order=>{
      const orderLines=itemsByOrder.get(order.id)||[];
      return <article className="order-card" key={order.id}>
        <div className="order-card-main"><div><span className="eyebrow">PEDIDO Nº {order.order_number}</span><h2>{customerName(order.customer_id)}</h2><p>{order.fulfillment==="delivery"?"Entrega":"Retiro en fábrica"} · {order.requested_date?"Solicitado: "+order.requested_date.split("-").reverse().join("/"):"Fecha a coordinar"}</p></div><span className={"inventory-status "+(["delivered","ready"].includes(order.status)?"known":"pending")}>{statusLabels[order.status]||order.status}</span></div>
        <div className="order-item-list">{orderLines.map(item=><div key={item.id}><span>{productNames.get(item.product_id)||"Producto"}</span><span>{item.boxes} cajas de {item.units_per_box_snapshot} + {item.loose_packages} sueltos ({item.total_packages} paquetes)</span></div>)}</div>
        <ReservationEditor key={order.id+":"+orderLines.map(item=>item.reservedPackages).join(",")} orderId={order.id} items={orderLines} productNames={productNames} isAdmin={isAdmin} status={order.status}/>
        <div className="order-card-foot"><span>Registrado: {new Date(order.created_at).toLocaleDateString("es-AR")}</span>{canCreate&&["received","review"].includes(order.status)&&<button className="inventory-action" type="button" disabled={loading} onClick={()=>confirmOrder(order.id)}>Confirmar pedido</button>}{isAdmin&&["received","review","confirmed","waiting_production","preparing","ready"].includes(order.status)&&<button className="order-cancel" type="button" disabled={loading} onClick={()=>cancelOrder(order.id)}>Cancelar pedido</button>}</div>
      </article>;
    })}</div>
    {!orders.length&&<p className="inventory-footnote">Todavía no hay pedidos registrados.</p>}
  </section>;
}
