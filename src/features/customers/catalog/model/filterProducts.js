export function filterProducts(products = [], term = '', sort = 'default') {
  const normalizedTerm = term.toLowerCase().trim()
  const result = products.filter(product => product.status === 'disponivel' && Number(product.stock) >= 1)
    .filter(product => {
      if (!normalizedTerm || normalizedTerm === 'default') return true
      const tags = Array.isArray(product.sales_tags)
        ? product.sales_tags.map(tag => tag.tag_name ?? tag).join(' ')
        : ''
      return [product.name, product.description, product.category, tags]
        .filter(Boolean).join(' ').toLowerCase().includes(normalizedTerm)
    })

  return [...result].sort((left, right) => {
    if (sort === 'lowprice') return Number(left.price) - Number(right.price)
    if (sort === 'highprice') return Number(right.price) - Number(left.price)
    return new Date(right.postDate) - new Date(left.postDate)
  })
}

export function parseCatalogRouteTerm(search = '') {
  if (search.startsWith('promo:')) return { term: search.slice('promo:'.length), isPromo: true }
  if (search === 'none') return { term: '', isPromo: false }
  return { term: search, isPromo: false }
}
