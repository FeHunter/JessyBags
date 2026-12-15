import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { ReleasesSlider } from '../../../../components/SliderShow/ReleasesSlider/ReleasesSlider'
import { LoadPageIndicator } from '../../../../components/LoadIndicator/LoadPageIndicator'
import { SmallBannerHomePage } from '../../../../components/Banners/Small_Banner_Home_Page/SmallBannerHomePage'
import { HighlightsGrade } from '../../../../components/HighlightProducts/HighlightsGrade'
import { BannerHomePage } from '../../../../components/Banners/Banner_Desktop/BannerHomePage'
import { useHomeViewModel } from '../viewmodels/useHomeViewModel'
import styles from './HomeView.module.css'

export function HomeView() {
  const home = useHomeViewModel()
  return (
    <StorePageLayout>
      <main className={styles.homePage}>
        {home.isLoading && <LoadPageIndicator />}
        {home.error && <p className={styles.error} role="alert">Não foi possível carregar o conteúdo da loja.</p>}
        <section className={styles.bannerContent}><BannerHomePage options={home.options} onClick={home.openPromotion} /></section>
        <section className={styles.servicesContent} aria-label="Serviços da loja">
          <p>{home.options.services?.service1}</p><p>{home.options.services?.service2}</p><p>{home.options.services?.service3}</p>
        </section>
        {home.highlights && <section className={styles.highlightsContent}><HighlightsGrade text={home.options.Highlights?.title} itens={home.highlights} /></section>}
        {home.options.small_banner?.title && <section className={styles.smallBannerContent}>
          <SmallBannerHomePage onClick={() => home.options.small_banner.promo_action && home.openPromotion(home.options.small_banner.promo_action)} backgroundImage={home.options.small_banner.image} text={home.options.small_banner.title} />
        </section>}
        <section className={styles.releasesContent}><ReleasesSlider /></section>
      </main>
    </StorePageLayout>
  )
}
