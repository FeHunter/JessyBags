import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { buildCorsHeader } from "../_shared/cors.ts";
import { getAuthenticatedUser } from "../_shared/getAuthUser.ts";
import { GetUserData } from "../_shared/getUserProfile.ts";
import { CalculateShippingWithFrenet } from "../_shared/services/Frenet.ts";

const URL_SUPABASE = Deno.env.get("URL_SUPABASE");
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get("SERVICE_ROLE_KEY_SUPABASE");

async function LoadProducts(order_products: any[]) {
  // monta ids para buscar os produtos
  const ids = order_products.map((item) => item.id);
  const query = ids.join(",");
  // Chamada API REST
  const params = new URLSearchParams({
    select:
      "id,name,price,stock,storetest_sales_and_tags(sales_tag_id,storetest_sales_tags(id,tag_name,active,sales_off))",
    id: `in.(${query})`,
  });
  const url = `${URL_SUPABASE}/rest/v1/storeTest_itens?${params}`;
  const resp = await fetch(url, {
    headers: {
      apikey: SERVICE_ROLE_KEY_SUPABASE,
    },
  });
  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(txt);
  }

  const produtos = await resp.json();

  // Valida e reserva estoque via RPC (SEGURANÇA REAL)
  const rpcPayload = order_products.map((item: any) => ({
    item_id: item.id,
    quantity: item.quantity,
  }));

  const rpcResp = await fetch(
    `${URL_SUPABASE}/rest/v1/rpc/validate_and_reserve_stock`,
    {
      method: "POST",
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_items: rpcPayload,
      }),
    },
  );

  if (!rpcResp.ok) {
    const txt = await rpcResp.text();
    throw new Error(`Erro ao validar estoque: ${txt}`);
  }

  const stockOk = await rpcResp.json();

  if (!stockOk) {
    throw new Error("Estoque insuficiente para um ou mais produtos");
  }

  // Anexa a quantidade escolhida pelo usuário
  for (let i = 0; i < produtos.length; i++) {
    const selected = order_products.find((p) => p.id === produtos[i].id);
    produtos[i].quantity = selected?.quantity ?? 1;
  }

  // Formata (InfinitePay) * Aqui onde é definido o preço
  console.log("Raw produtos:", JSON.stringify(produtos, null, 2));
  const formated_products_from_table = produtos.map((item) => ({
    ...item,
    sales_tags:
      item.storetest_sales_and_tags?.map((sat: any) => sat.storetest_sales_tags)
        .filter((tag: any) => tag?.active === true) ?? [],
  }));
  const formated_products = await formatProductsForPayment(
    formated_products_from_table,
  );
  console.log("Produtos Formatados:", formated_products);
  return formated_products;
}
export async function formatProductsForPayment(produtos: any[]) {
  /* Esta função calcular o preço do produto aplicando os descontos e retorno o obj final esperado pela infinitePay */
  return produtos.map((p) => {
    const quantity = Math.max(1, Number(p.quantity) || 1);
    const basePrice = parseFloat(String(p.price).replace(",", "."));

    // Filtra somente sales_tags ativas e com sales_off válido
    const activeTags = (p.sales_tags ?? []).filter((tag: any) =>
      tag?.active === true &&
      tag?.sales_off != null &&
      !isNaN(parseFloat(tag.sales_off))
    );

    // Soma total de desconto em %
    const total_off = activeTags.reduce((acc: number, tag: any) => {
      return acc + parseFloat(tag.sales_off);
    }, 0);

    // Aplica desconto e converte para centavos
    const discount = (basePrice / 100) * total_off;
    const priceWithDiscount = parseFloat((basePrice - discount).toFixed(2));
    const priceCents = Math.round(priceWithDiscount * 100);

    return {
      id: p.id,
      quantity,
      stock: p.stock,
      price: priceCents,
      description: p.name || "",
    };
  });
}

async function SaveOrderOnDB(
  user_id: string,
  order: { order_nsu: string },
  products: any[],
  shippingOption: any,
  checkOutURL: string,
) {
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // time to expire order
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_orders`, {
      method: "POST",
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation",
      },
      body: JSON.stringify({
        ...order,
        expires_at: expiresAt,
        payment_url: checkOutURL,
      }),
    });
    if (!resp.ok) {
      const txt = await resp.text();
      throw new Error(`Erro ao salvar pedido: ${txt}`);
    }
    // Save each product of the order
    const order_saved = await resp.json();

    await CreateShippingTableOnDb(order_saved[0], shippingOption);

    const order_id = parseInt(order_saved[0].id);
    await SaveProductsOrderOnDB(order_id, user_id, products);

    return order_id;
  } catch (err: Error | any) {
    console.log(`Error on update order on DB: ${err.message}`);
    throw err;
  }
}

async function CreateShippingTableOnDb(order: any, shippingOption: any) {
  if (!order?.id) {
    console.log("Error order id not found to create shipping table");
    return;
  }
  if (!shippingOption) {
    console.log("Error shippint information not found");
    return;
  }

  const body = {
    order_id: order.id,
    order_nsu: order.order_nsu,
    status: "CREATED",
    ready_for_label: false,
    label_generated: false,
    carrier_name: shippingOption.description,
    shipping_price: shippingOption.price,
    shipping_service_code: shippingOption.service_code,
    estimated_delivery_days: shippingOption.delivery_time,
  };
  try {
    const res = await fetch(`${URL_SUPABASE}/rest/v1/storetest_shipping`, {
      method: "POST",
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation",
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      console.log("Error on create shipping table: ", text);
    }
  } catch (err: Error | any) {
    console.log("Error on create shipping table: ", err.message);
  }
}

async function SaveProductsOrderOnDB(
  order_id: number,
  user_id: string,
  products: any[],
) {
  for (const product of products) {
    // on table
    const body_product = {
      order_id: order_id,
      user_id: user_id,
      product_id: product.id,
      quantity: product.quantity,
      unit_price: product.price,
      product_name: product.description,
    };
    try {
      const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_order_item`, {
        method: "POST",
        headers: {
          apikey: SERVICE_ROLE_KEY_SUPABASE,
          Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body_product),
      });
      if (!resp.ok) {
        const txt = await resp.text();
        throw new Error(`Erro ao salvar produtos do pedido: ${txt}`);
      }
    } catch (err: Error | any) {
      console.log(`Error on save products of the order on DB: ${err.message}`);
      throw err;
    }
  }
}
async function UpdateProductsStock(products: any[]) {
  // Call a SQL Function on supabase to change stock
  for (const item of products) {
    const resp = await fetch(
      `${URL_SUPABASE}/rest/v1/rpc/reserve_product_stock`,
      {
        method: "POST",
        headers: {
          apikey: SERVICE_ROLE_KEY_SUPABASE,
          Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          p_product_id: Number(item.id),
          p_quantity: Number(item.quantity),
        }),
      },
    );

    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(`Erro ao reservar estoque: ${err}`);
    }

    const success = await resp.json();

    if (!success) {
      throw new Error(
        `Estoque insuficiente para o produto ${item.product_id}`,
      );
    }
  }
}

async function SaveSoldProductsOnDB(order_id: number, products: any[]) {
  // Table columns: item_id, status (order, sold), order_id
  try {
    const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_itens_sold`, {
      method: "POST",
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(
        products.map((p) => ({
          item_id: p.id,
          status: "order",
          order_id: order_id,
        })),
      ),
    });
    if (!resp.ok) {
      const txt = await resp.text();
      console.log(`Erro ao salvar produtos vendidos: ${txt}`);
      return false;
    }
    return true;
  } catch (err: Error | any) {
    console.log(`Error on save sold products on DB: ${err.message}`);
    throw err;
  }
}

async function DeleteProductsFromCartOnDB(user_id: string, products: any[]) {
  try {
    const resp = await fetch(
      `${URL_SUPABASE}/rest/v1/storeTest_user_cart?user_uid=eq.${user_id}&item_id=in.(${
        products.map((p) => p.id).join(",")
      })`,
      {
        method: "DELETE",
        headers: {
          apikey: SERVICE_ROLE_KEY_SUPABASE,
          Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
          "Content-Type": "application/json",
        },
      },
    );
    if (!resp.ok) {
      const txt = await resp.text();
      throw new Error(`Erro ao deletar produtos do carrinho: ${txt}`);
    }
  } catch (err: Error | any) {
    console.log(`Error on delete products from cart on DB: ${err.message}`);
  }
}

async function CreateShippingFee(
  shipping: { carrier: string; value: number },
  products: any[],
  total_price: number,
  cep: string,
) {
  /* To infinitePay api is necessary to send the shipping price as a product item */

  /* shipping espected formmat
    carrier: "Loggi - Loggi"
    deliveryTime: "3 Dias Útil"
    value: 13.54
  */

  console.log("received shipping option: ", shipping);
  // Get selected shipping option
  let ServiceCode: string = "";
  let DeliveryTime: number = 0;
  let ShippingPrice: number = 0;
  const text = shipping.carrier;
  const [carrierRaw, rest] = text.split(" - ");
  const carrier = carrierRaw.trim();
  const service = rest?.split(".")[0]?.trim() ?? "";

  const total_price_reais = total_price / 100;

  try {
    const shipping = await CalculateShippingWithFrenet(
      products,
      total_price_reais,
      cep,
    );
    console.log("Shipping Response: ", shipping);
    if (!shipping) {
      console.log("Erro on calculate shipping with Frenet service");
      return null;
    }
    for (const op of shipping.ShippingSevicesArray) {
      if (
        `${op.Carrier}`.toLowerCase() === carrier.toLowerCase() &&
        `${op.ServiceDescription}`.toLowerCase() === service.toLowerCase()
      ) {
        ShippingPrice = parseFloat(op.ShippingPrice);
        ServiceCode = op.ServiceCode;
        DeliveryTime = parseInt(op.DeliveryTime);
      }
    }

    const shipping_option = {
      description: `${carrier} - ${service}`,
      quantity: 1,
      price: ShippingPrice,
      service_code: ServiceCode,
      delivery_time: DeliveryTime,
    };
    console.log("Shipping option: ", shipping_option);
    return shipping_option;
  } catch (err: Error | any) {
    console.log(`Erro com frete: ${err.message}`);
    throw err;
  }
}

async function callInfinitePay(
  payload: {
    items: any;
    handle: string;
    order_nsu: string;
    redirect_url: string;
    webhook_url: string;
    customer: { name: any; email: any; phone_number: string };
  },
) {
  try {
    const url = "https://api.infinitepay.io/invoices/public/checkout/links";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      const text = await response.text();
      console.log(`Erro InfinitePay: ${text}`);
      throw new Error(`Erro ao salvar pedido: ${text}`);
    }
    // Return the URL to payment
    return await response.json();
  } catch (err: Error | any) {
    console.log(`Catch InfinitePay Erro: ${err.message}`);
    throw err;
  }
}

// Auxiliar Functions
const GenerateOrderNSU = (user: any) => {
  const string_name = user && user.user_metadata.name ||
    user.user_metadata.displayName || "";
  const user_name =
    `${string_name}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(
      /\s+/g,
      "_",
    ).toUpperCase() || "";
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 10);
  return `${user_name}-${timestamp}${random}`.toUpperCase();
};

const GetTotalPriceProducts = async (products: any[]) => {
  const productsTotal = products.reduce((total, item) => {
    return total + (Number(item.price) * Number(item.quantity));
  }, 0);
  return productsTotal;
};

type Payload = {
  order_products: [];
  shipping: any;
  cep: string;
};

Deno.serve(async (req) => {
  const { allowOrigin, headers: corsHeaders } = await buildCorsHeader(req);

  try {
    // Origin não permitida
    if (!allowOrigin) {
      return new Response(
        JSON.stringify({ error: "Origin não permitida" }),
        {
          status: 403,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        },
      );
    }

    // Preflight
    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }
    if (req.method !== "POST") {
      return new Response(null, {
        status: 405,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Check autentication
    const user = await getAuthenticatedUser(req);
    // Load user informations to payload
    const userData = await GetUserData(user.id); // get profile and address

    // Recevi body
    const body = await req.json().catch(() => {}) as Payload || null;
    if (!body.order_products || !body.shipping) {
      return new Response(
        JSON.stringify({
          error: "Produtos do pedido não informados, deve ser uma array",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        },
      );
    }
    const products = await LoadProducts(body.order_products);

    // payload to send do infinitePay api
    const inifitePay_Payload = {
      handle: "lalunebrecho",
      order_nsu: GenerateOrderNSU(user),
      redirect_url:
        "https://lalunejessybags.firebaseapp.com/Pagamento-Confirmado",
      webhook_url:
        "https://jrxdgxvgbwkzclwryzmn.supabase.co/functions/v1/webhook-infinitepay",
      customer: {
        name: userData?.profile?.name,
        email: user.user_metadata.email,
        phone_number: (userData?.profile?.phone) || "5511900000000",
      },
    };
    // order to save on database, manager control
    const calculate_total_price_of_products = await GetTotalPriceProducts(
      products,
    );
    const order_to_DB = {
      user_id: user.id,
      order_nsu: inifitePay_Payload.order_nsu,
      paymente_status: "processing",
      shipping_status: "pending",
      delivery_address: userData?.address,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      total_price: calculate_total_price_of_products,
    };

    // Create shipping price
    const shipping_option = await CreateShippingFee(
      body.shipping,
      products,
      calculate_total_price_of_products,
      body.cep,
    );
    if (!shipping_option) {
      return new Response(
        JSON.stringify({ error: "Erro ao calcular o frete" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        },
      );
    }

    // update payload order with DB products loaded
    const all_products_with_shipping = [...products, shipping_option];
    const final_payload = {
      ...inifitePay_Payload,
      items: all_products_with_shipping,
    };
    const checkOutURL = await callInfinitePay(final_payload);
    if (!checkOutURL || !checkOutURL.url) {
      return new Response(
        JSON.stringify({ error: "Erro ao gerar link de pagamento" }),
        {
          status: 502,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        },
      );
    }
    // Processed only if infinitePay return payment URL
    if (checkOutURL.url) {
      // Save order
      const order_id = await SaveOrderOnDB(
        user.id,
        order_to_DB,
        products,
        shipping_option,
        checkOutURL.url,
      );
      if (!order_id) {
        // Return erro if order not saved
        return new Response(
          JSON.stringify({ error: "Erro ao criar o pedido, tente novamente." }),
          {
            status: 500,
            headers: { "Content-Type": "application/json", ...corsHeaders },
          },
        );
      }

      // Save products as selled
      const savedSelled = await SaveSoldProductsOnDB(order_id, products);
      if (!savedSelled) {
        return new Response(
          JSON.stringify({ message: "Este produto já foi vendido" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json", ...corsHeaders },
          },
        );
      }

      // Update products stock
      await UpdateProductsStock(products);

      // Clear user cart
      await DeleteProductsFromCartOnDB(user.id, products);

      // Return checkout URL
      return new Response(
        JSON.stringify({ checkOutURL }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        },
      );
    }
  } catch (err: Error | any) {
    console.log(`Error: ${err.message}`);
    return new Response(
      JSON.stringify({ error: err.message ?? "Erro interno" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      },
    );
  }
});
