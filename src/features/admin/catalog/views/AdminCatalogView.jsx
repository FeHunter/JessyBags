import { AddItemForm } from '../../../../components/Forms/AddItemForm/AddItemForm'
import { useAdminCatalogViewModel } from '../viewmodels/useAdminCatalogViewModel'
import styles from './AdminCatalogView.module.css'

export function AdminCatalogView() {
  const vm = useAdminCatalogViewModel()
  return <div className={styles.catalog}>
    <div className={styles.listPanel}>
      <label htmlFor="admin-product-search">Buscar produto</label>
      <input id="admin-product-search" value={vm.search} onChange={event => vm.setSearch(event.target.value)} placeholder="Nome, descrição ou categoria" />
      {vm.loading && <p role="status">Carregando produtos…</p>}
      {vm.error && <div role="alert"><p>{vm.error.message}</p><button type="button" onClick={vm.retry}>Tentar novamente</button></div>}
      {!vm.loading && !vm.error && vm.products.length === 0 && <p>Nenhum produto encontrado.</p>}
      <ul className={styles.productList}>
        {vm.products.map(product => <li key={product.id}>
          <button type="button" onClick={() => vm.setSelectedProduct(product)}>{product.name} <span>{product.price}</span></button>
          <button type="button" aria-label={`Excluir ${product.name}`} onClick={() => vm.setProductToDelete(product)}>Excluir</button>
        </li>)}
      </ul>
    </div>
    <section className={styles.editor} aria-label="Editor de produto">
      {vm.selectedProduct
        ? <AddItemForm toEdit={vm.selectedProduct} allProducts={vm.products} setReload={vm.refresh} />
        : <p>Selecione um produto para editar.</p>}
    </section>
    {vm.productToDelete && <div className={styles.dialogBackdrop}>
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="delete-product-title">
        <h2 id="delete-product-title">Excluir produto</h2>
        <p>Deseja excluir <strong>{vm.productToDelete.name}</strong>? Esta ação não poderá ser desfeita.</p>
        {vm.error && <p role="alert">{vm.error.message}</p>}
        <button type="button" onClick={vm.deleteSelected} disabled={vm.deleting}>{vm.deleting ? 'Excluindo…' : 'Confirmar exclusão'}</button>
        <button type="button" onClick={() => vm.setProductToDelete(null)} disabled={vm.deleting}>Cancelar</button>
      </section>
    </div>}
  </div>
}
