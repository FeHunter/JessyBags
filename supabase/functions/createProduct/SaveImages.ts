import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const URL_SUPABASE = Deno.env.get("URL_SUPABASE");
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get("SERVICE_ROLE_KEY_SUPABASE");

// CREATE CLIENT
const supabase = createClient(URL_SUPABASE, SERVICE_ROLE_KEY_SUPABASE);

export async function SaveCoverImage(img: File, product_id: number) {
  // const ext = img.name?.split('.').pop() ?? 'jpg'
  const image_folder = `produtos/${product_id}/cover_image`;

  const { error } = await supabase.storage.from("storeTest_Images").upload(
    image_folder,
    img,
    {
      contentType: img.type,
      upsert: true,
      cacheControl: "public, max-age=31536000",
    },
  );

  if (error) {
    console.log(`Erro upload storage: ${error.message}`);
    return false;
  }
  const { data } = supabase.storage.from("storeTest_Images").getPublicUrl(
    image_folder,
  );

  // Update cover link on table
  const resp = await fetch(
    `${URL_SUPABASE}/rest/v1/storeTest_itens?id=eq.${product_id}`,
    {
      method: "PATCH",
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({ cover_img: data.publicUrl }),
    },
  );

  if (!resp.ok) {
    const txt = await resp.text();
    console.log(`Error to update cover_img link on table : ${txt}`);
    return false;
  }

  return true;
}

export async function SaveLookImage(looksImgs: any[], product_id: number) {

  const images_links = [];
  
  // save all images
  for (const lookImg of looksImgs) {

    if (!lookImg.img || !(lookImg.img instanceof File)) {
      images_links.push(lookImg.img) // put the text url on links array
      console.log("null img or not a File, no update needed.")
      continue
    }

    const image_folder = `produtos/${product_id}/looksImages_${lookImg.id}`;

    const { error } = await supabase.storage.from("storeTest_Images").upload(
      image_folder,
      lookImg.img,
      {
        contentType: lookImg.img.type,
        upsert: true,
        cacheControl: "public, max-age=31536000",
      },
    );
  
    if (error) {
      console.log(`Erro upload storage: ${error.message}`);
      return false;
    }
    const { data } = supabase.storage.from("storeTest_Images").getPublicUrl(
      image_folder,
    );
    if (data){
      images_links.push({ id: lookImg.id, url: data.publicUrl });
    }else {
      console.log(`error to save image ${lookImg.id}`);
    }
  }

  console.log('links to save: ', images_links);

  // Update cover link on table
  const resp = await fetch(
    `${URL_SUPABASE}/rest/v1/storeTest_itens?id=eq.${product_id}`,
    {
      method: "PATCH",
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({ look_image: images_links }),
    },
  );

  if (!resp.ok) {
    const txt = await resp.text();
    console.log(`Error to update similar_look_image link on table : ${txt}`);
    return false;
  }

  return true;
}

export async function SaveSegundImage(img: File, product_id: number) {
  // const ext = img.name?.split('.').pop() ?? 'jpg'
  const image_folder = `produtos/${product_id}/segund_image`;

  const { error } = await supabase.storage.from("storeTest_Images").upload(
    image_folder,
    img,
    {
      contentType: img.type,
      upsert: true,
      cacheControl: "public, max-age=31536000",
    },
  );

  if (error) {
    console.log(`Erro upload storage: ${error.message}`);
    return false;
  }
  const { data } = supabase.storage.from("storeTest_Images").getPublicUrl(
    image_folder,
  );

  // Update cover link on table
  const resp = await fetch(
    `${URL_SUPABASE}/rest/v1/storeTest_itens?id=eq.${product_id}`,
    {
      method: "PATCH",
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE,
        Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({ segund_img: data.publicUrl }),
    },
  );

  if (!resp.ok) {
    const txt = await resp.text();
    console.log(`Error to update segund_img link on table : ${txt}`);
    return false;
  }

  return true;
}

export async function SaveImages(images: File[], product_id: number) {
  const images_links = [];
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    // const ext = img.name.split('.').pop()
    const image_folder = `produtos/${product_id}/image_${i}`;

    const { error } = await supabase.storage.from("storeTest_Images").upload(
      image_folder,
      img,
      {
        contentType: img.type,
        upsert: true,
        cacheControl: "public, max-age=31536000",
      },
    );

    if (error) {
      console.log(`Erro upload storage: ${error.message}`);
      return false;
    }
    const { data } = supabase.storage.from("storeTest_Images").getPublicUrl(
      image_folder,
    );
    if (data) images_links.push(data.publicUrl);
  }
  if (images_links.length > 0) {
    // const images_to_json = JSON.stringify(images_links)
    const res = await fetch(
      `${URL_SUPABASE}/rest/v1/storeTest_itens?id=eq.${product_id}`,
      {
        method: "PATCH",
        headers: {
          apikey: SERVICE_ROLE_KEY_SUPABASE,
          Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({ images: images_links }),
      },
    );

    if (!res.ok) {
      const txt = await res.text();
      console.log(`Error to update all images links on table : ${txt}`);
      return false;
    }
  }
  return true;
}
