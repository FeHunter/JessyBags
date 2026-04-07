import style from './TermsOfUse.module.css'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { useCachedResource } from '../../../services/reactQuery/useCachedResource'
import { TermCard } from './TermCard'

export function TermsOfUse (){

    // CAHCE CONTROL
    const { data } = useCachedResource('home_config')
    const { data: terms } = useCachedResource('get_terms_of_use')

    return (
        <DefaultPageLayout
            header={ <Header /> }
            container={
                <section className={style.container} >
                    <div className={style.header} >
                        <h1 className={style.headerTitle} > Termos de uso <br/> <b>{data?.site_name}</b> </h1>
                    </div>
                    <div className={style.termsList} >
                        { terms && terms.map((term, i) => {
                            const term_count = (i + 1)
                            return <TermCard key={`term_card_${i}`} term={term} count={term_count} />
                        }) }
                    </div>
                </section>
            }
            footer={ <Footer/> }
        />
    )
}