import { Form, Formik, ErrorMessage } from "formik"
import style from "./AboutMeForm.module.css"
import { ButtonToConfirm } from "../../Buttons/Buttons"
import { toast } from "react-toastify"
import { useEffect, useState } from "react"
import { FormSection } from "../FormSection"
import { ItemForm } from "../ItemForm"
import { FormInputField } from "../FormInputField"
import { FormInputImage } from "../FormInputImage"
import { LoadIndicator } from "../../LoadIndicator/LoadIndicator"
import { supabase } from "../../../services/supabase/supabaseClient"
import { AdminCallEdgeFunctionActions } from "../../../services/supabase/supabaseEdgeFunctionsCall"
import { GetUser } from "../../../services/supabase/supabaseSiteAction"
import { useCachedResource } from "../../../services/reactQuery/useCachedResource"

export function AboutMeForm() {
    
    // CACHE CONTROL
    const { data: posts, error: posts_error, isLoading: post_loading } = useCachedResource('get_about_me_posts')
    const { data: user } = GetUser()

    const [loading, setLoading] = useState(false)
    const [savedPosts, setSavedPosts] = useState(posts)
    const [contents, setContents] = useState( posts || [])
    const [contentText, setContentText] = useState({
        title: '',
        text: '',
    })
    const [inputImage, setInputImage] = useState(null)

    useEffect(() => {
        if (loading) {
        const timer = setTimeout(() => {
            setLoading(false)
        }, 500)
        return () => clearTimeout(timer)
        }
    }, [loading, post_loading]) 


    // FUNCTIOSN
    const AddContentToList = (values) => {
        try {
        setLoading(true)

        const newPost = {
            title: values.title,
            text: values.text,
            files: [inputImage] || null
        }

        setContents(prev => [...prev, newPost])

        } catch (err) {
        console.log('Erro on add content to list: ', err.message)
        } finally {
        setContentText({
            title: '',
            text: ''
        })
        setInputImage(null)
        }
    }

    const RemoveContentFromList = (index) => {
        try {
        setLoading(true)
        setContents(prev => prev.filter((_, i) => i !== index))
        } catch (err) {
        console.log('Erro on remove content from list: ', err.message)
        }
    }

    const SaveAllPosts = async () => {
        if (contents.length === 0) {
        toast("Adicione ao menos um Post.")
        return
        }

        setLoading(true)

        try {
        for (const post of contents) {
            await SavePost(post)
        }
        toast('Todos os posts foram enviados!')
        setContents([])
        } catch (err) {
        console.log(err.message)
        toast('Erro ao salvar posts')
        } finally {
        setLoading(false)
        }
    }

    const SavePost = async (post) => {

        if (!user) {
        toast('Não logado')
        return
        }

        try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!session) {
            toast('Usuário não autenticado')
            return
        }

        const post_text = {
            title: post.title,
            text: post.text,
            action: 'create'
        }

        const post_image = post.files ? post.files : []

        const res = await AdminCallEdgeFunctionActions( 'about_me_posts', user.email, post_text, post_image )

        if (res) {
            toast(`Post "${post.title}" salvo com sucesso!`)
        } else {
            toast(`Não foi possível salvar o post "${post.title}".`)
        }

        } catch (error) {
            console.log(error.message)
            toast('Algo deu errado, tente novamente.')
        }
    }

    return (
        <Formik
            initialValues={contentText}
            enableReinitialize={true}
            onSubmit={(values) => AddContentToList(values)}
        >
        <>
            {!loading &&
            <Form className={style.formContent}>

                <FormSection label={'Adicione caixas de texto'}>

                <ItemForm>
                    <label htmlFor="title">Título</label>
                    <FormInputField id="title" name="title" />
                    <ErrorMessage name="title" component="p" className={style.errorMessage} />
                </ItemForm>

                <ItemForm>
                    <label htmlFor="text">Texto conteúdo</label>
                    <FormInputField
                    id="text"
                    name="text"
                    as="textarea"
                    style={{ whiteSpace: 'pre-wrap' }}
                    />
                    <ErrorMessage name="text" component="p" className={style.errorMessage} />
                </ItemForm>

                <ItemForm>
                    <label htmlFor="image">Imagem Destaque</label>

                    <FormInputImage
                    name="image"
                    type="file"
                    onChange={(event) => {
                        const file = event.target.files[0]
                        if (!file) return
                        const extension = file.name.split('.').pop()
                        const newFile = new File( [file], `file_${Date.now()}.${extension}`, { type: file.type } )
                        setInputImage(newFile)
                    }}
                    />

                    {inputImage && (
                    <>
                        <p>Imagem selecionada</p>
                        <div className={style.imagesPreview}>
                        <img
                            className={style.imgPreview}
                            src={URL.createObjectURL(inputImage)}
                            alt="preview"
                        />
                        </div>
                    </>
                    )}

                    <ErrorMessage name="image" component="p" className={style.errorMessage} />
                </ItemForm>

                <ItemForm>
                    <ButtonToConfirm type="submit" icon="Adicionar" />
                </ItemForm>

                </FormSection>

                <FormSection label={'Posts'}>
                    {contents.length > 0 && contents.map((content, i) => {
                        return (
                            <div key={`${content.title}_${i}`} className={style.contentPreviewBox} >
                                {content.files &&
                                    <img
                                        src={typeof(content.files[0]) === 'string' ? content.files[0] : URL.createObjectURL(content.files[0]) }
                                        alt="preview"
                                        className={style.imgPreview}
                                    />
                                }
                                <div style={{ display: 'flex', flexDirection: 'column', width: '50%' }}>
                                    <p style={{ fontWeight: 'bold' }}> {content.title} </p>
                                    <p style={{ whiteSpace: 'pre-line' }} > {content.text} </p>
                                </div>
                                <button type="button" onClick={() => RemoveContentFromList(i)} >
                                    Remover
                                </button>
                            </div>   
                        )
                    })}
                </FormSection>

                <ButtonToConfirm type="button" icon="Salvar Posts" onClick={SaveAllPosts} />

            </Form>
            || <LoadIndicator />
            }
        </>
        </Formik>
    )
}