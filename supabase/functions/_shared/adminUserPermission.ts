const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

// Verifiy admin access permission
export async function AdminVerifiyUserPermission (user_email: string){
  try {
    const url = `${URL_SUPABASE}/rest/v1/storeTest_admin?select=email`
    const res = await fetch(url, {
      headers: {
        apikey: SERVICE_ROLE_KEY_SUPABASE
      }
    })
    if (!res.ok){
      const resText = await res.text()
      console.log('Erro on access allowed table: ', resText)
      throw new Error(resText)
    }

    const data = await res.json()
    const emails = data.map((item: any) => { return item.email })
    if (data && emails.includes(user_email)){
      return true
    }else {
      return false
    }

  }catch (err: Error | any){
    console.log('Erro on load allowed users table')
  }
}
