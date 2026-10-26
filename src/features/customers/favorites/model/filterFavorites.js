export function filterFavorites(items = [], term = '') {
  const normalized = term.toLowerCase().trim()
  if (!normalized) return items
  return items.filter(item => [item.name, item.description, item.category]
    .filter(Boolean).join(' ').toLowerCase().includes(normalized))
}
