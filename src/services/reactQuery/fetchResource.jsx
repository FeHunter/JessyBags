export const fetchResource = async (resource, params) => {
    const query = new URLSearchParams({ resource, ...(params && { 
        params: JSON.stringify(params)
    }) }).toString()

    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/readDb?${query}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
        },
    })

    if (!response.ok) {
        const text = await response.text()
        console.log('Erro: ', text)
        throw new Error('Erro ao buscar recurso')
    }

    return response.json()
}