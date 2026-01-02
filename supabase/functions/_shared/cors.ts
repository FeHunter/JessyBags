
// CORS
const ALLOWED_ORIGINS = new Set([
  'https://lalunejessybags.firebaseapp.com',
  'https://lalunejessybags.web.app',
  'http://localhost:5173'
]);
export async function buildCorsHeader(req) {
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