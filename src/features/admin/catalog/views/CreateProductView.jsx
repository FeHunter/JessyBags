import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { AddItemForm } from '../../../../components/Forms/AddItemForm/AddItemForm'
import styles from './CreateProductView.module.css'

export function CreateProductView({ embedded = false }) {
  const content = <main className={styles.page}>
    <h1>Adicionar produto</h1>
    <AddItemForm />
  </main>
  return embedded ? content : <StorePageLayout>{content}</StorePageLayout>
}
