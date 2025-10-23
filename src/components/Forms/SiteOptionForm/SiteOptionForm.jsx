import { Formik, Form } from 'formik'
import { FormInputField } from '../FormInputField'
import { FormSection } from '../FormSection'
import { ItemForm } from '../ItemForm'
import style from './SiteOptionForm.module.css'
import { useState } from 'react'

export function SiteOptionForm () {

    const [options, setOptions] = useState({
        site_name: '',
        main_color: '',
        bk_color: '',
        hd_color: '',
        btn_txt_color: '',
        shadow_color: '',
        borders_color: '',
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

    return (
        <Formik
            validationSchema={()=> {}}
            onSubmit={async (values) => {

            }}
        >
            <Form className={style.formContent}>
                <FormSection label={'Configurações do Site'}>
                    <ItemForm>
                        <label htmlFor="site_name">Nome do site</label>
                        <FormInputField id="site_name" type="text" name="site_name" placeholder="Nome do site" value={options.site_name} onChange={(e)=>{ setOptions({...options, site_name: e.target.value}) }} />
                    </ItemForm>
                </FormSection>
                <FormSection label={'Cores do Site'}>
                    <ItemForm>
                        <label htmlFor="main_color">Cor principal</label>
                        <div className={style.colorField}>
                            <input type="color" name="main_color" id="main_color" onChange={(e)=>{ setOptions({...options, main_color: e.target.value}) }} />
                            <p className={style.txtColorView} style={{color: options.main_color}}>{options.main_color}</p>
                        </div>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="bk_color">Cor do fundo</label>
                        <div className={style.colorField}>
                            <input type="color" name="bk_color" id="bk_color" onChange={(e)=>{ setOptions({...options, bk_color: e.target.value}) }} />
                            <p className={style.txtColorView} style={{color: options.bk_color}}>{options.bk_color}</p>
                        </div>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="hd_color">Cor do cabeçalho - Header</label>
                        <div className={style.colorField}>
                            <input type="color" name="hd_color" id="hd_color" onChange={(e)=>{ setOptions({...options, hd_color: e.target.value}) }} />
                            <p className={style.txtColorView} style={{color: options.hd_color}}>{options.hd_color}</p>
                        </div>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="btn_txt_color">Cor do texto dos Botões <span style={{fontSize: '.9em', textDecoration: 'underline', fontStyle: 'italic'}}>O botão tera a cor principal</span></label>
                        <div className={style.colorField}>
                            <input type="color" name="btn_txt_color" id="btn_txt_color" onChange={(e)=>{ setOptions({...options, btn_txt_color: e.target.value}) }} />
                            <p className={style.txtColorView} style={{color: options.btn_txt_color}}>{options.btn_txt_color}</p>
                        </div>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="shadow_color">Cor para sombras</label>
                        <div className={style.colorField}>
                            <input type="color" name="shadow_color" id="shadow_color" onChange={(e)=>{ setOptions({...options, shadow_color: e.target.value}) }} />
                            <p className={style.txtColorView} style={{color: options.shadow_color}}>{options.shadow_color}</p>
                        </div>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="borders_color">Cor para bordas</label>
                        <div className={style.colorField}>
                            <input type="color" name="borders_color" id="borders_color" onChange={(e)=>{ setOptions({...options, borders_color: e.target.value}) }} />
                            <p className={style.txtColorView} style={{color: options.borders_color}}>{options.borders_color}</p>
                        </div>
                    </ItemForm>
                </FormSection>
            </Form>
        </Formik>
    )
}