import { useEffect, useState } from 'react'
import style from './TermsForm.module.css'
import { toast, ToastContainer } from 'react-toastify'
import { LoadIndicator } from '../../LoadIndicator/LoadIndicator'
import { TermFormCard } from './TermFormCard'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { ErrorMessage, Form, Formik } from 'formik'
import { FormSection } from '../FormSection'
import { ItemForm } from '../ItemForm'
import { FormInputField } from '../FormInputField'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
import { AdminCallEdgeFunctionActions } from '../../../services/supabase/supabaseEdgeFunctionsCall'

export function TermsForm () {

    const { data: user } = GetUser()

    const terms = null
    const [loading, setLoading] = useState(false)
    const [contents, setContents] = useState( terms || [])
    const [contentText, setContentText] = useState({
        title: '',
        text: '',
    })
   

    useEffect(()=> {
        LoadTerms()
    }, [])
    useEffect(()=>{
        // auto end loading
        if (loading) {
            setTimeout(() => {
                setLoading(false)
            }, 1000)
        }
    },[loading])


    // FUNCTIOSN
    const LoadTerms = async () => {
        try {
            const laoded_terms = await SelectOnTableWhere('storeTest_terms', '*', '', '', false)
            setContents(laoded_terms)
        }catch (err) {
            console.log(`Erro to load terms: `, err.message)
        }
    }
    const AddContentToList = (values) => {
        setLoading(true)
        try {
            const newPost = {
                ...values
            }
            // Verify to update content
            if (newPost?.intern_id || values.title){
                const index = contents.findIndex(post => post.title === newPost.title || post.intern_id === newPost?.intern_id)
                if (index !== -1) {
                    const updated = [...contents]
                    updated[index] = newPost
                    setContents(updated)
                    return
                }
            }
            setContents(prev => [...prev, newPost])
        } catch (err) {
            console.log('Erro on add content to list: ', err.message)
        } finally {
            setContentText({ title: '', text: '' })
        }
    }
    const RemoveContentFromList = async (index) => {
        try {
            setLoading(true)
            const body = {...contents[index], action: 'delete'}
            const res = await AdminCallEdgeFunctionActions( 'terms_of_use', user.email, body, null )
            if (res === 'ok'){
                setContents(prev => prev.filter((_, i) => i !== index))
            }else {
                toast('Erro ao deletar, tente novamente.')
            }
            setContents(prev => prev.filter((_, i) => i !== index))
        } catch (err) {
            console.log('Erro on remove content from list: ', err.message)
        }
    }
    const AddTerm = async () => {
        setLoading(true)
        if (!user) {
            toast('Não logado')
            return
        }

        try {
            for ( const term of contents ) {
                const term_body = {
                    ...term,
                    action: term.intern_id ? 'update' : 'create'
                }
                const res = await AdminCallEdgeFunctionActions( 'terms_of_use', user.email, term_body, null )
                if (res) {
                    toast(`Post "${term.title}" salvo com sucesso!`)
                } else {
                    toast(`Não foi possível salvar o post "${term.title}".`)
                }
            }

        } catch (error) {
            console.log(error.message)
            toast('Algo deu errado, tente novamente.')
        }
    }

    return (
        <section className={style.container} >
            <ToastContainer />
            <div className={style.header}>
                <p>Gerenciar termos de uso, defina os termos para uso da plataforma.</p>
            </div>
            <div className={style.salesTagList}>
                { !loading &&
                    <Formik
                        initialValues={contentText}
                        enableReinitialize={true}
                        onSubmit={(values) => {
                            if (values.title.length > 0 && values.text.length > 0){
                                AddContentToList(values)
                            }
                        }}
                    >
                        <Form className={style.formContainer}>
                            <span id="TOP_FORM" ></span>
                            <FormSection label={'Adicionar Termo'}>
                                <ItemForm>
                                    <label htmlFor="title">Título</label>
                                    <FormInputField id="title" name="title" />
                                    <ErrorMessage name="title" component="p" className={style.errorMessage} />
                                </ItemForm>
                                <ItemForm>
                                    <label htmlFor="text">Texto conteúdo</label>
                                    <FormInputField id="text" name="text" as="textarea" rows='10' style={{ whiteSpace: 'pre-wrap' }} />
                                    <ErrorMessage name="text" component="p" className={style.errorMessage} />
                                </ItemForm>
                                <ItemForm>
                                    <ButtonToConfirm type="submit" icon="Adicionar" />
                                </ItemForm>
                            </FormSection>
            
                            <FormSection label={'Meus Termos'}>
                                {contents.length > 0 && contents.map((term, i) => {
                                    return <TermFormCard
                                        key={`post_preview_content_${i}`}
                                        term={term}
                                        handleEdit={()=>{
                                            setContentText(term)
                                            document.getElementById('TOP_FORM')?.scrollIntoView({ behavior: 'smooth' })
                                        }}
                                        handleRemove={()=>{ RemoveContentFromList(i) }}
                                    />
                                })}
                            </FormSection>
            
                            <ButtonToConfirm type="button" icon="Atualizar Termos" onClick={AddTerm} />
            
                        </Form>
                    </Formik>
                    ||
                    <LoadIndicator />
                }
            </div>
        </section>
    )
}