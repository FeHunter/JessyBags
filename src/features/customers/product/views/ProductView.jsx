import { useParams } from 'react-router-dom'
import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { LoadPageIndicator } from '../../../../components/LoadIndicator/LoadPageIndicator'
import { ProductCard } from '../../../../components/ProdcutCard/ProductCard'
import { ProductPageImages } from './components/Images/ProductPageImages'
import { ProductPageDetails } from './components/Details/ProductPageDetails'
import { EvaluationComments } from './components/EvaluationComments/EvaluationComments'
import { useProductViewModel } from '../viewmodels/useProductViewModel'
import styles from './ProductView.module.css'

export function ProductView() {
  const { id } = useParams()
  const { product, imageUrls, isLoading, error, notFound } = useProductViewModel(id)

  if (isLoading) return <StorePageLayout><LoadPageIndicator iconType="product" text="Preparando…" /></StorePageLayout>
  if (error) return <StorePageLayout><p className={styles.message} role="alert">Não foi possível carregar este produto. Tente novamente mais tarde.</p></StorePageLayout>
  if (notFound) return <StorePageLayout><p className={styles.message}>Produto não encontrado.</p></StorePageLayout>

  return (
    <StorePageLayout>
      <main className={styles.productPage}>
        <article className={styles.productDetails}>
          <div className={styles.imageContent}><ProductPageImages images={imageUrls} name={product.name} /></div>
          <div className={styles.detailsContent}><ProductPageDetails item={product} /></div>
        </article>
        {product.about && <article className={styles.about}>
          <h2 className={styles.subTitle}>Descrição</h2>
          <p className={styles.aboutText}>{product.about}</p>
        </article>}
        {product.similar?.length > 0 && <article className={styles.similarProducts}>
          <h2 className={styles.subTitle}>Você pode gostar</h2>
          <div className={styles.similarProductsList}>{product.similar.map((similarProduct, index) => <ProductCard key={similarProduct.id ?? index} item={similarProduct} />)}</div>
        </article>}
        <article className={styles.evaluationComments}><EvaluationComments /></article>
      </main>
    </StorePageLayout>
  )
}
