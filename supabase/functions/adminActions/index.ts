// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'
import { AdminVerifiyUserPermission } from '../_shared/adminUserPermission.ts'
import { SiteSettings } from './siteSettings.ts'

const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

type payload = {
  action: string,
  email: string,
  body: any
}
const ACTIONS = [
  'verifypermission',
  'sitesettings',
]

Deno.serve(async (req) => {

  const { allowOrigin, headers: corsHeaders } = await buildCorsHeader(req)

  try {
    if (!allowOrigin) {
      return new Response(JSON.stringify({error: 'Origin não permitida'}),
      {status: 403, headers: { "Content-Type": "application/json", ...corsHeaders }}
    )}
    // Preflight
    if (req.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      })
    }
    if (req.method !== "POST"){
      return new Response(null, {
        status: 405,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      })
    }

    // Get body
    const body = await req.json().catch(()=>{}) as payload
    // validate body
    if (!body?.action || !ACTIONS.includes(body.action)) {
      return new Response(JSON.stringify(`
        Body must be at formate: (action: any, email: str, body: any)
        Action must be: ${ACTIONS.join(', ')}
      `),
      { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders} })
    }
    const action = body?.action.toLocaleLowerCase()
    console.log(body)

    // user permission
    if (action === 'verifypermission'){
      const allowed = await AdminVerifiyUserPermission(body.email)
      console.log('Allowed user: ', allowed) 
      return new Response(JSON.stringify({data: allowed, executedAction: action}),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders} })
    }
    // Save site settings
    if (action === 'sitesettings'){
      const res = await SiteSettings(body.body)
      console.log('save site settings: ', res)
    }

    return new Response(JSON.stringify('ok'),
    { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders} })

  }catch(err: Error | any){
    console.log(err)
    return new Response(JSON.stringify(`Erro to execute: ${err.message}`),
    { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders} })
  }

})
