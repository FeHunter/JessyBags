// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { buildCorsHeader } from '../_shared/cors.ts'
import { AdminVerifiyUserPermission } from '../_shared/adminUserPermission.ts'

// Import Actions
import { SiteSettings } from './siteSettings.ts'
import { HomePageSettings } from './homePageSettings.ts'
import { ContactsAndSocialMedia } from './contactsAndSocial.ts'
import { AdditionalButtons } from './additionalButtons.ts'
import { SaveAboutMePost } from "./aboutMe.ts";
import { TermsOfUse } from "./termsOfUse.ts";
import { DeleteProductById } from "./deleteProduct.ts";
import { DeleteImages } from './SaveImages.ts'

const ACTIONS = [
  'verifypermission',
  'sitesettings',
  'homepagesettings',
  'contactsandsocialmedia',
  'additional_buttons',
  'about_me_posts',
  'terms_of_use',
  'delete_product_id',
  'delete_images'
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
    const formData = await req.formData()
    const action = formData.get('action')
    const email = formData.get('email') as string
    const bodyRaw = formData.get('body')
    const body = JSON.parse(bodyRaw as string)
    // Get files/images
    const files = []
    for (const [key, value] of formData.entries()) {
      if (key.startsWith('file_')) {
        files.push(value) // this is a file
      }
    }
    
    console.log('to execute: ', action)
    console.log('body: ', body)
    console.log('files: ', files)

    // user permission
    if (action === 'verifypermission'){
      const allowed = await AdminVerifiyUserPermission(email)
      console.log('Allowed user: ', allowed) 
      return new Response(JSON.stringify({data: allowed, executedAction: action}),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders} })
    }
    // Save site settings
    if (action === 'sitesettings'){
      const res = await SiteSettings(body)
      console.log('saved site settings: ', res)
    }
    // Save Homepage Settings
    if (action === 'homepagesettings'){
      const res = await HomePageSettings(body, files)
      console.log('Saved homepage settings: ', res)
    }
    // Save Contacts and social media
    if (action === 'contactsandsocialmedia'){
      const res = await ContactsAndSocialMedia(body)
      console.log('Saved contacts and social media settings: ', res)
    }
    // Save Addtional Buttons
    if (action === 'additional_buttons'){
      const res = await AdditionalButtons(body)
      console.log('Saved Additional Buttons settings: ', res)
    }

    if (action === 'about_me_posts'){
      const file = files[0]
      const res = await SaveAboutMePost(body, file)
      console.log('Saved Post About Me: ', res)
    }

    if (action === 'terms_of_use'){
      const res = await TermsOfUse(body)
      console.log('Saved Terms of Use: ', res)
    }

    if (action === 'delete_product_id'){
      const res = await DeleteProductById(body)
      console.log(`Item ID (${body.id}) was deleted`, res)
    }

    if (action === 'delete_images'){
      const res = await DeleteImages(body.bucket_name, body.files_path, body.image_name)
      console.log(`Deleted images from (${body.image_name}) was deleted`, res)
    }

    return new Response(JSON.stringify('ok'),
    { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders} })

  }catch(err: Error | any){
    console.log(err)
    return new Response(JSON.stringify(`Erro to execute: ${err.message}`),
    { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders} })
  }

})
