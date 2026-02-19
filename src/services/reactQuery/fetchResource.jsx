export const fetchResource = async (resource, params) => {
    const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/readDb?resource=${resource}`, {
            headers: {
                "Content-Type": "application/json",
                // Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`, // JWT Disable to allow chace control
            },
        }
    )
    if (!response.ok) {
        const text = await response.text()
        console.log('Erro: ', text)
        throw new Error('Erro ao buscar recurso')
    }
    return response.json()
}

// export const fetchResource = async (resource, queryParams = {}) => {

//   const formattedParams = {}

//   Object.entries(queryParams).forEach(([key, value]) => {
//     formattedParams[key] = Array.isArray(value)
//       ? value.join(',')
//       : value
//   })

//   const params = new URLSearchParams({
//     resource,
//     ...formattedParams
//   })

//   const response = await fetch(
//     `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/readDb?${params.toString()}`,
//     {
//       headers: {
//         Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
//       }
//     }
//   )

//   if (!response.ok) {
//     throw new Error('Erro ao buscar recurso')
//   }

//   return response.json()
// }