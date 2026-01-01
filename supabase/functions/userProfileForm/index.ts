// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';
const URL_SUPABASE = Deno.env.get('URL_SUPABASE');
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE');
// CREATE CLIENT
const supabase = createClient(URL_SUPABASE, SERVICE_ROLE_KEY_SUPABASE);
async function getAuthenticatedUser(req) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) throw new Error('Token ausente');
  const { data, error } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
  if (error || !data?.user) throw new Error('Usuário não autenticado');
  return data.user;
}
// CORS
const ALLOWED_ORIGINS = new Set([
  'https://lalunejessybags.firebaseapp.com',
  'https://lalunejessybags.web.app',
  'http://localhost:5173'
]);
async function buildCorsHeader(req) {
  const origin = req.headers.get('origin') ?? '';
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : null;
  return {
    allowOrigin,
    headers: {
      "Access-Control-Allow-Origin": allowOrigin ?? '',
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": [
        "authorization",
        "content-type",
        "apikey",
        "x-client-info",
        "x-supabase-authorization"
      ].join(", "),
      "Vary": "Origin"
    }
  };
}
async function SaveImageAndReturnURL(img, userId) {
  const ext = img.name.split('.').pop();
  const fileName = `${userId}.${ext}`;
  const filePath = `users/${fileName}`;
  const { error } = await supabase.storage.from('storeTest_Images').upload(filePath, img, {
    contentType: img.type,
    upsert: true
  });
  if (error) {
    throw new Error(`Erro upload storage: ${error.message}`);
  }
  const { data } = supabase.storage.from('storeTest_Images').getPublicUrl(filePath);
  return data.publicUrl;
}
async function getCurrentProfile(user_uid, userToken) {
  const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_user?user_uid=eq.${user_uid}&select=profile`, {
    headers: {
      apikey: Deno.env.get('ANON_KEY_SUPABASE'),
      Authorization: `Bearer ${userToken}`
    }
  });
  if (!resp.ok) return null;
  const data = await resp.json();
  return data[0]?.profile ?? null;
}
async function AddToDB(data, userToken) {
  const currentProfile = await getCurrentProfile(data.user_uid, userToken);
  const profile = {
    ...currentProfile ?? {},
    name: data.name,
    phone: data.phone
  };
  if (data.image_url) {
    profile.image_url = data.image_url;
  }
  const resp = await fetch(`${URL_SUPABASE}/rest/v1/storeTest_user?on_conflict=user_uid`, {
    method: 'POST',
    headers: {
      apikey: Deno.env.get('ANON_KEY_SUPABASE'),
      Authorization: `Bearer ${userToken}`,
      "Content-Type": "application/json",
      "Prefer": "resolution=merge-duplicates"
    },
    body: JSON.stringify({
      user_uid: data.user_uid,
      profile,
      address: {}
    })
  });
  const txt = await resp.text();
  if (!resp.ok) {
    console.log('DB ERROR:', txt);
    throw new Error(txt);
  }
}
Deno.serve(async (req)=>{
  const { allowOrigin, headers: corsHeaders } = await buildCorsHeader(req);
  try {
    // verify origin
    if (!allowOrigin) {
      return new Response(JSON.stringify({
        error: 'Origin não permitida'
      }), {
        status: 403,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders
        }
      });
    }
    // preflight
    if (req.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }
    if (req.method !== "POST") {
      return new Response(null, {
        status: 405,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders
        }
      });
    }
    // body
    const formData = await req.formData();
    const name = formData.get('name');
    const phone = formData.get('phone');
    const imgFile = formData.get('file');
    // fast validation
    if (name.length < 3) {
      return new Response(JSON.stringify({
        message: 'Nome inválido'
      }), {
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders
        }
      });
    }
    if (phone.length !== 11) {
      return new Response(JSON.stringify({
        message: 'Número do telefone inválido'
      }), {
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders
        }
      });
    }
    // Check autentication
    const user = await getAuthenticatedUser(req);
    // upload iamge
    let imageUrl = null;
    if (imgFile && imgFile instanceof File && imgFile.size > 0) {
      imageUrl = await SaveImageAndReturnURL(imgFile, user.id);
    }
    // save on db
    const authHeader = req.headers.get('authorization');
    await AddToDB({
      name,
      phone,
      image_url: imageUrl,
      user_uid: user.id
    }, authHeader.replace('Bearer ', ''));
    return new Response(JSON.stringify({
      message: 'Dados salvos com sucesso!'
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders
      }
    });
  } catch (err) {
    console.log(`Error on ${err.message}`);
    return new Response(JSON.stringify({
      error: err.message
    }), {
      status: 403,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders
      }
    });
  }
});
