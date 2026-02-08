/*
to deploy this function use the command:
supabase functions deploy webhook-infinitepay --no-verify-jwt
*/

import "jsr:@supabase/functions-js/edge-runtime.d.ts";
// import { ResendEmail } from '../_shared/services/Resend.ts'

const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

// Verify for order on DB
async function VerifyOrder (order_nsu: string) {
  /*
    Verify if order exists on DB
    and get procuts of the order, then return the products

    go to the bale  "storeTest_order_item" and get products "product_id" where order_nsu = order_id
  */
  const orderResp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_orders?order_nsu=eq.${order_nsu}&select=id,storeTest_order_item(product_id)`, {
    headers: {
      apikey: SERVICE_ROLE_KEY_SUPABASE,
      Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
    },
  })
  const orders = await orderResp.json()
  // validate order
  if (!orders || orders.length === 0) return null

  // get products is
  const productIds = orders[0]?.storeTest_order_item?.map(i => i.product_id) ?? []
  console.log("Product Ids on order:", productIds)

  console.log("Order found:", orders[0])
  return { ...orders[0], product_ids: productIds }
}

async function UpdateOrder (body: any) {
  const updateDataOnDB = {
    invoice_slug: body.invoice_slug,
    amount: body.amount,
    paid_amount: body.paid_amount,
    installments: body.installments,
    capture_method: body.capture_method,
    transaction_nsu: body.transaction_nsu,
    // order_nsu: body.order_nsu, 
    receipt_url: body.receipt_url,
    paymente_status: 'paid',
    shipping_status: 'pending',
    updated_at: new Date().toISOString()
  }

  try {
    const res = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_orders?order_nsu=eq.${body.order_nsu}`, {
      method: 'PATCH',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateDataOnDB)
    })
    if (!res.ok) {
      const txt = await res.text()
      throw new Error(`Erro ao atualizar pedido: ${txt}`)
    }
  }catch(err) {
    console.error("Error updating order on DB:", err)
    return null
  }
}

async function SetProductsOfTheOrderAsSold (product_ids: number[], order_id: number) {
  // Table columns: item_id, status (order, sold), order_id
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_itens_sold?order_id=eq.${order_id}`, {
      method: 'PATCH',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product_ids.map(p=>( { item_id: p, status: 'sold', order_id: order_id })))
    })
    if (!resp.ok) {
      const txt = await resp.text()
      throw new Error(`Erro ao salvar produtos vendidos: ${txt}`)
    }
  }catch (err: Error | any) {
    console.log(`Error on save sold products on DB: ${err.message}`)
  }
}

// Update shipping table
async function UpdateShippingTable (order_nsu: string) {

  if (!order_nsu) return

  const send_body = {
    status: 'READY_FOR_LABEL',
    ready_for_label: true,
  }

  try {
    const res = await fetch(`${URL_SUPABASE}/rest/v1/storetest_shipping?order_nsu=eq.${order_nsu}`,{
      method: 'PATCH',
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(send_body)
    })
    if (!res.ok){
      const text = await res.text()
      console.log('Error on update shipping status: ', text)
      throw new Error(`Error on update shipping status: ${text}`)
    }
  }catch(err: Error | any){
    console.log('Erro on update shipping table: ', err.message)
  }
}

Deno.serve(async (req: Request) => {
  try {

    // get body
    const body = await req.json().catch(() => null)
    console.log("Raw webhook body:", body)

    // empty body
    if (!body){
      console.log('Empty body')
      return new Response('ok', {status: 200})
    }

    // validate check for order number
    if (!body.order_nsu){
      console.log("Order number not found")
      return new Response('ok', {status: 200})
    }

    // validate order with DB check
    const order = await VerifyOrder(body.order_nsu)
    console.log("Order nsu:", body.order_nsu)
    if (!order) {
      console.log(`Order was not found on DB ${body.order_nsu}`)
      return new Response('ok', {status: 200})
    }

    // Check if order is already paid
    if (order.paymente_status === "paid"){
      console.log("Order was already paid")
      return new Response('ok', {status: 200})
    }

    // One last validation to check payment
    if (!body.transaction_nsu || body.paid_amount <= 0) {
      console.log('Invalid payment data')
      return new Response('ok', { status: 200 })
    }

    // Update paymente status
    await UpdateOrder(body)
    // Set products as sold
    await SetProductsOfTheOrderAsSold(order.product_ids, order.id)
    // Update shipping table to ready to label
    await UpdateShippingTable(body.order_nsu)

    // return ok
    return new Response('ok', { status: 200 })

  }catch(err){
    console.error("Webhook InfinitePay error:", err)
    return new Response("ok", { status: 200 })
  }
})