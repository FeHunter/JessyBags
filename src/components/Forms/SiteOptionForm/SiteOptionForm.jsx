import { Formik, Form } from 'formik'
import { FormInputField } from '../FormInputField'
import { FormSection } from '../FormSection'
import { ItemForm } from '../ItemForm'
import style from './SiteOptionForm.module.css'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { AdminCallEdgeFunctionActions } from '../../../services/supabase/supabaseEdgeFunctionsCall'
import { useCachedResource } from '../../../services/reactQuery/useCachedResource'
import { LoadIndicator } from '../../LoadIndicator/LoadIndicator'
import { APP_SETTINGS } from '../../../shared/config/AppSettings'

export function SiteOptionForm ({user}) {

    // CACHE CONTROL
    const [loading, setLoading] = useState(false)
    const { data } = useCachedResource('home_config')

    const { theme } = APP_SETTINGS
    const [options, setOptions] = useState({
        site_name: APP_SETTINGS.app.name,
        colors: {
            main_color: theme.primaryColor,
            bk_color: theme.backgroundColor,
            hd_color: theme.headerColor,
            btn_txt_color: theme.buttonTextColor,
            shadow_color: theme.shadowColor,
            borders_color: theme.borderColor,
        }
    })
    // Mental map for colors and variables
    // --background-color       | bk_color
    // --header-color           | hd_color
    // --button-border          | main_color
    // --button-color           | main_color
    // --button-text-color      | btn_txt_color
    // --text-color             | main_color
    // --i-color                | main_color
    // --box-shadow-color       | shadow_color
    // --border-color           | borders_color

    useEffect(()=>{
        if (data?.site_name && data?.color_pallet){
            setOptions({
                site_name: data.site_name,
                colors: data.color_pallet
            })
        }
    }, [data])

    // FUNCTIONS
    const AddOptions = async () => {
        try {
            setLoading(true)
            toast('salvando dados')
            const toSend = {
                config_id: 1,
                site_name: `${options.site_name}`,
                color_pallet: options.colors
            }
            await AdminCallEdgeFunctionActions('sitesettings', user.email, toSend)
            toast('Dados salvos com sucesso!')
        }catch (error) {
            toast('Algo deu errado, tente novamente.')
            console.log(`error: ${error.message}`)
        }finally {
            setLoading(false)
        }
    }

    return (
        <Formik
            initialValues={options}
            onSubmit={() => {
                if (!loading) AddOptions()
            }}
        >
           <>
            {
                !loading &&
                <Form className={style.formContent}>
                    <FormSection label={'Configurações do Site'}>
                        <ItemForm>
                            <label htmlFor="site_name">Nome do site</label>
                            <FormInputField id="site_name" type="text" name="site_name" placeholder="Nome do site"
                                value={options.site_name} onChange={(e)=>{ setOptions({...options, site_name: e.target.value}) }} />
                        </ItemForm>
                    </FormSection>
                    <FormSection label={'Cores do Site'}>
                        <ItemForm>
                            <label htmlFor="main_color">Cor principal</label>
                            <div className={style.colorField}>
                                <input type="color" name="main_color" id="main_color"
                                value={options.colors.main_color} onChange={(e)=>{ setOptions({...options, colors: {...options.colors, main_color: e.target.value} }) }} />
                                <p className={style.txtColorView} style={{color: options.main_color}}>{options.main_color}</p>
                            </div>
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="bk_color">Cor do fundo</label>
                            <div className={style.colorField}>
                                <input type="color" name="bk_color" id="bk_color" 
                                value={options.colors.bk_color} onChange={(e)=>{ setOptions({...options, colors: {...options.colors, bk_color: e.target.value }}) }} />
                                <p className={style.txtColorView} style={{color: options.bk_color}}>{options.bk_color}</p>
                            </div>
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="hd_color">Cor do cabeçalho - Header</label>
                            <div className={style.colorField}>
                                <input type="color" name="hd_color" id="hd_color" 
                                value={options.colors.hd_color}  onChange={(e)=>{ setOptions({...options, colors: {...options.colors, hd_color: e.target.value} }) }} />
                                <p className={style.txtColorView} style={{color: options.hd_color}}>{options.hd_color}</p>
                            </div>
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="btn_txt_color">Cor do texto dos Botões <span style={{fontSize: '.9em', textDecoration: 'underline', fontStyle: 'italic'}}>O botão tera a cor principal</span></label>
                            <div className={style.colorField}>
                                <input type="color" name="btn_txt_color" id="btn_txt_color" 
                                value={options.colors.btn_txt_color}  onChange={(e)=>{ setOptions({...options, colors: {...options.colors, btn_txt_color: e.target.value} }) }} />
                                <p className={style.txtColorView} style={{color: options.btn_txt_color}}>{options.btn_txt_color}</p>
                            </div>
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="shadow_color">Cor para sombras</label>
                            <div className={style.colorField}>
                                <input type="color" name="shadow_color" id="shadow_color" 
                                value={options.colors.shadow_color}  onChange={(e)=>{ setOptions({...options, colors: {...options.colors, shadow_color: e.target.value} }) }} />
                                <p className={style.txtColorView} style={{color: options.shadow_color}}>{options.shadow_color}</p>
                            </div>
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="borders_color">Cor para bordas</label>
                            <div className={style.colorField}>
                                <input type="color" name="borders_color" id="borders_color" 
                                value={options.colors.borders_color}  onChange={(e)=>{ setOptions({...options, colors: { ...options.colors, borders_color: e.target.value }}) }} />
                                <p className={style.txtColorView} style={{color: options.borders_color}}>{options.borders_color}</p>
                            </div>
                        </ItemForm>
                        <ButtonToConfirm type={'submit'} icon={'Salvar'} />
                    </FormSection>
                </Form>
            ||
                <LoadIndicator /> 
            }           
           </>
        </Formik>
    )
}
