export async function fetchResource(resource, params) {
  const query = new URLSearchParams({
    resource,
    ...(params && { params: JSON.stringify(params) }),
  }).toString()
  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/readDb?${query}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`Não foi possível carregar ${resource}.`)
  }
  return response.json()
}
