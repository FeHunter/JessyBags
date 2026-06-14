// TO-DO: Verify if user is admin - Fix to validate data
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { buildCorsHeader } from "../_shared/cors.ts";
import { getAuthenticatedUser } from "../_shared/getAuthUser.ts";
import {
  SaveCoverImage,
  SaveImages,
  SaveLookImage,
  SaveSegundImage,
} from "./SaveImages.ts";
import { AdminVerifiyUserPermission } from "../_shared/adminUserPermission.ts";
import { SaveSugestionLook } from "./SaveSugestionLook.ts";

const URL_SUPABASE = Deno.env.get("URL_SUPABASE");
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get("SERVICE_ROLE_KEY_SUPABASE");

type payload_values = {
  name: string;
  about: string;
  price: number;
  status: string;
  insertion_date: any;
  cover_img: any;
  segund_img: any;
  stock: number;
  shipping_height: number;
  shipping_width: number;
  shipping_weight: number;
  shipping_length: number;
  shipping_isFragile: boolean;
  similar_to_look: [];
  similar_to_look_image: any;
};

type payload_tags = string[];
type payload_sales_tags = string[];

type payload_attributes = {
  p_attributes: {
    color: string;
    size: string;
    item_id: string;
  };
};

async function CreateProdut(
  values: payload_values,
  tags: payload_tags,
  sales_tags: payload_sales_tags,
  attributes: payload_attributes,
) {
  const product_obj = {
    p_item: values,
    p_tags: tags ?? null,
    p_sales_tags: sales_tags ?? null,
    p_attributes: attributes ?? null,
  };
  console.log("Creating Product: ", product_obj);
  try {
    const rpcResp = await fetch(`${URL_SUPABASE}/rest/v1/rpc/create_product`, {
      method: "POST",
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product_obj),
    });
    if (!rpcResp.ok) {
      const txt = await rpcResp.text();
      console.log(`Error create product: ${txt}`);
      return false;
    }
    const respJson = await rpcResp.json();
    return respJson;
  } catch (err: any) {
    console.log("Erro create product: ", err.message);
    return false;
  }
}

Deno.serve(async (req: Request) => {
  const { allowOrigin, headers: corsHeaders } = await buildCorsHeader(req);

  try {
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

    const user = await getAuthenticatedUser(req);

    // Validate user permission
    const permission = await AdminVerifiyUserPermission(user.email);
    console.log("User Permission: ", permission);
    if (!permission) {
      return new Response(JSON.stringify({ error: "User not allowed" }), {
        status: 403,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Read body as formData
    const rawBody = await req.formData();
    const rawData = rawBody.get("data") as string;
    const body = JSON.parse(rawData);
    const coverImg = rawBody.get("cover_img") as File;
    const segundImg = rawBody.get("segund_img") as File;
    const SimilarLookImage = rawBody.get("similar_to_look_image") as File;
    const images = rawBody.getAll("images") as File[];

    if (!body.values || !body.tags || !body.attributes) {
      return new Response(
        JSON.stringify({
          error: "Invalid body: values, tags and attributes are required",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        },
      );
    }

    const item_saved = await CreateProdut(
      body.values,
      body.tags,
      body.sales_tags,
      body.attributes,
    );
    console.log(item_saved);

    if (!item_saved) {
      return new Response(JSON.stringify(`error`), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Save images
    if (images.length > 0) {
      const saveImages = await SaveImages(images, item_saved.id);
      if (!saveImages) {
        console.error("Error saving images for item:", item_saved.id);
      }
    }
    // Save Cover Image
    if (coverImg) {
      const saveCoverImage = await SaveCoverImage(coverImg, item_saved.id);
      if (!saveCoverImage) {
        console.log("Error to save images");
      }
    }
    // Save Segund Image
    if (segundImg) {
      const saveSegundImage = await SaveSegundImage(segundImg, item_saved.id);
      if (!saveSegundImage) {
        console.log("Error to save images");
      }
    }
    // Save Look Image -> Return image url to save with obj of the sugestion_look
    if (body.similar_look){

      /*
        Receive arrays with looks ids and images
        1° save all images
        2° save all img and save link with look_sugestion obj
        3° save final obj with look + img on table 
      */

      // Save images
      if (SimilarLookImage) {
        const saveSimilarLookImage = await SaveLookImage(
          SimilarLookImage,
          item_saved.id,
        );
        if (!saveSimilarLookImage) {
          console.log("Error to save images");
        }
      }
      
      // Save on table
      SaveSugestionLook(body.similar_look)

    }

    console.log("Ok");
    return new Response(JSON.stringify(`ok`), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (err: any) {
    console.log(err.message);
    return new Response(JSON.stringify(`error: ${err.message}`), {
      status: 400,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
