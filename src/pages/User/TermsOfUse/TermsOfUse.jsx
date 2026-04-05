import style from './TermsOfUse.module.css'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { useEffect, useState } from 'react'
import { useCachedResource } from '../../../services/reactQuery/useCachedResource'

export function TermsOfUse (){

    // CAHCE CONTROL
    const { data } = useCachedResource('home_config')
    const { data: terms } = useCachedResource('get_terms_of_use')

    // const [terms, setTerms] = useState(null)

    // useEffect(()=>{
    //     LoadTerms()
    // },[])

    // const LoadTerms = async () => {
    //     try {
    //         const laoded_terms = await SelectOnTableWhere('storeTest_terms', '*', '', '', false)
    //         setTerms(laoded_terms)
    //     }catch (err) {
    //         console.log(`Erro to load terms: `, err.message)
    //     }
    // }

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
                            return (
                                <div className={style.termCard} >
                                    <h2 className={style.termCardTitle} > {term_count}° _ {`${term.title}`.toUpperCase()} </h2>
                                    <p className={style.termCardText} style={{ whiteSpace: 'pre-line' }} > {term.text} </p>
                                </div>
                            )
                        }) }
                    </div>
                </section>
            }
            footer={ <Footer/> }
        />
    )
}