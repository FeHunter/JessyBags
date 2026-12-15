import { useCatalogViewModel } from '../viewmodels/useCatalogViewModel'
import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { ListView } from '../../../../components/ListView/ListView'
import styles from './ProductListingView.module.css'

export function ProductListingView() {
  const catalog = useCatalogViewModel()

  return (
    <StorePageLayout>
      <section className={styles.container}>
        <div className={styles.headerContent}>
          <h1 className={styles.pageTitle}>Explorar Produtos</h1>
          <select aria-label="Ordenar produtos" className={styles.selectionButton} value={catalog.sortBy} onChange={event => catalog.setSortBy(event.target.value)}>
            <option value="default">Padrão</option>
            <option value="lowprice">Menor Preço</option>
            <option value="highprice">Maior Preço</option>
          </select>
        </div>
        <div className={styles.sideFilters}>
          {catalog.salesTags.map((tag, index) => {
            const label = tag.tag_name ?? tag.name ?? tag
            return <button className={styles.salesTagBtn} key={`${label}-${index}`} aria-pressed={catalog.searchTerm === label} onClick={() => catalog.setSearchTerm(label)}>{label}</button>
          })}
          {catalog.searchTerm && <button className={styles.clearSalesFilterBtn} onClick={() => catalog.setSearchTerm('')} title="Limpar filtro">Limpar</button>}
        </div>
        {catalog.isLoading && <p role="status">Carregando produtos…</p>}
        {catalog.error && <p role="alert">Não foi possível carregar os produtos. Tente novamente mais tarde.</p>}
        {!catalog.isLoading && !catalog.error && catalog.products.length === 0 && <p>Nenhum produto disponível para esta busca.</p>}
        {!catalog.isLoading && !catalog.error && catalog.products.length > 0 && (
          <div className={styles.listContent}>
            <ListView list={catalog.products} filteredList={catalog.products} getSearchValue={catalog.setSearchTerm} searchParams={catalog.searchTerm} />
          </div>
        )}
      </section>
    </StorePageLayout>
  )
}
