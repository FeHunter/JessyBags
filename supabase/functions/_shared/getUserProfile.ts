const URL_SUPABASE = Deno.env.get('URL_SUPABASE')
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE')

type UserData = {
  profile: Record<string, any> | null
  address: Record<string, any> | null
}

export async function GetUserData(user_uid: string): Promise<UserData | null> {
    /*
    Vai buscar os dados do usuário na tabela storeTest_user com base no user_uid fornecido.
    Retorna um objeto contendo os campos profile e address, ou null se o usuário não for encontrado ou ocorrer um erro.
    */
    try {
        const resp = await fetch( `${URL_SUPABASE}/rest/v1/storeTest_user?user_uid=eq.${user_uid}&select=profile,address`, {
            headers: {
            apikey: SERVICE_ROLE_KEY_SUPABASE!,
            Authorization: `Bearer ${SERVICE_ROLE_KEY_SUPABASE}`,
            }
        }
        )

        if (!resp.ok) {
        const txt = await resp.text()
        throw new Error(`Erro ao obter dados do usuário: ${txt}`)
        }

        const users: UserData[] = await resp.json()
        if (!users.length) return null

        return {
        profile: users[0].profile ?? null,
        address: users[0].address ?? null,
        }
    } catch (err: any) {
        console.log(`Error on get user data: ${err.message}`)
        return null
    }
}
