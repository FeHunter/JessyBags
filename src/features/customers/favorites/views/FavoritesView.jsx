import { Link } from 'react-router-dom'
import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { ListView } from '../../../../components/ListView/ListView'
import { useFavoritesViewModel } from '../viewmodels/useFavoritesViewModel'
import styles from './FavoritesView.module.css'

export function FavoritesView() {
  const favorites = useFavoritesViewModel()

  return (
    <StorePageLayout>
      <main className={styles.page}>
        <h1>Lista de favoritos</h1>
        {favorites.isLoading && <p role="status">Carregando favoritos…</p>}
        {favorites.error && <p role="alert">Não foi possível carregar seus favoritos.</p>}
        {!favorites.isLoading && !favorites.error && !favorites.user && <p>Entre na sua conta para ver seus favoritos. <Link to="/Login">Fazer login</Link></p>}
        {!favorites.isLoading && !favorites.error && favorites.user && favorites.products.length === 0 && <p>{favorites.searchTerm ? 'Nenhum favorito corresponde à busca.' : 'Você ainda não tem produtos favoritos.'}</p>}
        {!favorites.isLoading && !favorites.error && favorites.products.length > 0 && (
          <ListView
            list={favorites.products}
            filteredList={favorites.products}
            getSearchValue={favorites.setSearchTerm}
            searchParams={favorites.searchTerm}
          />
        )}
      </main>
    </StorePageLayout>
  )
}
