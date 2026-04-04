// CORS
const ALLOWED_ORIGINS = new Set([
  'http://localhost:5173',
  'https://jessybags-nat4--5173--4c73681d.local-corp.webcontainer.io',
  'https://lalunejessybags.firebaseapp.com',
  'https://lalunejessybags.web.app',
]);

export async function buildCorsHeader(req: Request) {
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

export function buildPublicCorsHeader() {
  return {
    allowOrigin: '*',
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": [
        "authorization",
        "content-type",
        "apikey",
        "x-client-info",
        "x-supabase-authorization"
      ].join(", "),
    }
  };
}