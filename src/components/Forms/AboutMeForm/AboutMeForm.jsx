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
import { PostPrevew } from "./PostPrevew"

export function AboutMeForm() {
    
    // CACHE CONTROL
    const { data: posts, error: posts_error, isLoading: post_loading } = useCachedResource('get_about_me_posts')
    const { data: user } = GetUser()

    const [loading, setLoading] = useState(false)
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
    useEffect(()=>{
        if (posts){
            setContents(posts)
        }
    },[posts])


    // FUNCTIOSN
    const AddContentToList = (values) => {
        try {
            setLoading(true)
            const newPost = {
                files: [inputImage] || null,
                ...values
            }
            // Verify to update content
            if (newPost?.intern_id){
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
            setInputImage(null)
        }
    }

    const RemoveContentFromList = async (index) => {
        try {
            setLoading(true)
            const body = {...contents[index], action: 'delete'}
            const res = await AdminCallEdgeFunctionActions( 'about_me_posts', user.email, body, [] )
            if (res === 'ok'){
                setContents(prev => prev.filter((_, i) => i !== index))
            }else {
                toast('Erro ao deletar, tente novamente.')
            }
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

            const post_body = {
                ...post,
                action: post.intern_id ? 'update' : 'create'
            }

            const post_image = typeof(post.files) === 'string' ? [] : post.files

            const res = await AdminCallEdgeFunctionActions( 'about_me_posts', user.email, post_body, post_image )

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
                <span id="TOP_FORM" ></span>
                <FormSection label={'Adicione caixas de texto'}>
                    <ItemForm>
                        <label htmlFor="title">Título</label>
                        <FormInputField id="title" name="title" />
                        <ErrorMessage name="title" component="p" className={style.errorMessage} />
                    </ItemForm>

                    <ItemForm>
                        <label htmlFor="text">Texto conteúdo</label>
                        <FormInputField id="text" name="text" as="textarea" style={{ whiteSpace: 'pre-wrap' }} />
                        <ErrorMessage name="text" component="p" className={style.errorMessage} />
                    </ItemForm>

                    <ItemForm>
                        <label htmlFor="image">Imagem Destaque</label>

                        <FormInputImage name="image" type="file"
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
                                    src={ typeof(inputImage) !== 'string' ? URL.createObjectURL(inputImage) : inputImage}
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
                        return <PostPrevew
                            key={`post_preview_content_${i}`}
                            content={content}
                            onRemove={()=>{ RemoveContentFromList(i) }}
                            onEdit={()=>{
                                const {files, ...content_} = content
                                setContentText(content_)
                                setInputImage(files[0])
                                document.getElementById('TOP_FORM')?.scrollIntoView({ behavior: 'smooth' })
                            }}
                        />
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