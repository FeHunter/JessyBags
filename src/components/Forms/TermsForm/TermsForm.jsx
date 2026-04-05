import { useEffect, useState } from 'react'
import style from './TermsForm.module.css'
import { ToastContainer } from 'react-toastify'
import { LoadIndicator } from '../../LoadIndicator/LoadIndicator'
import { InputTermForm } from './InputTermForm'
import { InsertOnTable, SelectOnTableWhere } from '../../../services/supabase/supabaseActions'

export function TermsForm () {

    const [loading, setLoading] = useState(false)
    const terms_table = {
        buy: 'purchase_terms',
        cancel: 'cancellation_terms'
    }
    const [termsInitialValeus, setTermsInitialValeus] = useState(null)

    useEffect(()=> {
        LoadTerms()
    }, [])


    const LoadTerms = async () => {
        try {
            const laoded_terms = await SelectOnTableWhere('storeTest_terms', '*', '', '', false)
            let terms_list = new Map([])
            for (const term of laoded_terms){
                terms_list.set(term.term, { form_title: term.title, form_text: term.text })
            }
            setTermsInitialValeus(terms_list)
        }catch (err) {
            console.log(`Erro to load terms: `, err.message)
        }
    }
    const AddTerm = async (term = '', term_form) => {
        // 'term' params is to the table, must be a default
        try {
            const term_obj = {
                term: term,
                title: term_form.form_title,
                text: term_form.form_text
            }
            const data = await InsertOnTable('storeTest_terms', term_obj, ['term'])
            console.log(data)
        }catch (err) {
            console.log(`Erro to update term ${term.title}: `, err.message)
        }
    }

    return (<>
        {!loading &&
            <section className={style.container} >
                <ToastContainer />
                <div className={style.header}>
                    <p>Gerenciar termos de uso, defina os termos para uso da plataforma.</p>
                </div>
                <div className={style.salesTagList} >
                    <InputTermForm key={`Term_buying_form`}
                        initialValues={ termsInitialValeus && termsInitialValeus.get(terms_table.buy) }
                        title={'Termo - Comprar na plataforma'}
                        placeholderTitle={'Título para termo de compras'}
                        placeholderText={'Descreve os detalhes do termo de compras para a plataforma'}
                        placeholderButton={'Atualizar Termo de Compras'}
                        handleSubmit={(values)=>{
                            AddTerm(terms_table.buy, values)
                        }}
                    />
                    <InputTermForm key={`Term_cancel_order_form`}
                        initialValues={ termsInitialValeus && termsInitialValeus.get(terms_table.cancel) }
                        title={'Termo - Cancelar compras'}
                        placeholderTitle={'Título para termo de cancelamento'}
                        placeholderText={'Descreve os detalhes do termo de cancelamento'}
                        placeholderButton={'Atualizar Termo de Cancelamento'}
                        handleSubmit={(values)=>{
                            AddTerm(terms_table.cancel, values)
                        }}
                    />
                </div>
            </section>
            ||
            <LoadIndicator />
        }
    </>)
}