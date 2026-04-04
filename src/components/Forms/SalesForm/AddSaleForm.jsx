import { ErrorMessage, Form, Formik } from 'formik'
import style from './AddSaleForm.module.css'
import { ItemForm } from '../ItemForm'
import { FormInputField } from '../FormInputField'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
import { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { InsertOnTable } from '../../../services/supabase/supabaseActions'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import * as yup from 'yup'
import { LoadIndicator } from '../../LoadIndicator/LoadIndicator'
import { NormalizeText } from '../../../utils/utils'

export function AddSaleForm ({ handleRefresh }) {

    const { data: user } = GetUser()
    const [loading, setLoading] = useState(false)
    const saleObj = {
        tag_name: '',
        active: false,
        sales_off: 1,
    }


    const onAddReloadSales = () => {
        handleRefresh(true)
    }
    async function AddSale (values) {
        if (user){
            try {
                setLoading(true)
                const now = new Date()
                const sale_body = {
                    ...values,
                    created_at: now.toISOString(),
                    updated_at: now.toISOString(),
                    created_by_uid: user.id
                }
                const res = await InsertOnTable('storetest_sales_tags', sale_body, ['id'])
                if (res) {
                    toast('Promoção salva com sucesso!')
                    onAddReloadSales()
                }else {
                    toast('Erro ao salvar promoção, tente novamente.')
                }
            }catch(err){
                console.log(`Error to create sale: ${err.message}`)
            }finally {
                setLoading(false)
            }
        }else {
            toast('Usuário não encontrado.')
        }
    }
    const validateSchema = yup.object().shape({
        tag_name: yup.string().required('Nome para promoção necessário'),
        sales_off: yup.number().required('Desconto da promoção necessário').min('1', 'O desconto não pode ser de 0'),
    })

    return (
        <section>
            { !loading &&
                <Formik
                    initialValues={saleObj}
                    validationSchema={validateSchema}
                    onSubmit={(values)=> {
                        AddSale({
                            ...values,
                            tag_name: NormalizeText(values.tag_name)
                        })
                    }}
                >
                    <Form className={style.form} >
                        <ToastContainer />
                        <div className={style.inputFields}>
                            <ItemForm>
                                <label htmlFor="tag_name">Promoção *</label>
                                <FormInputField id="tag_name" type="text" name="tag_name" placeholder="Promoção..." />
                                <ErrorMessage name="tag_name" component="p" className={style.errorMessage}/>
                            </ItemForm>
                            <ItemForm>
                                <label htmlFor="sales_off">Desconto *</label>
                                <FormInputField id="sales_off" type="number" name="sales_off" placeholder="%" min='1' />
                                <ErrorMessage name="sales_off" component="p" className={style.errorMessage}/>
                            </ItemForm>
                        </div>
                        <div className={style.activeBtnField}>
                            <ItemForm>
                                <label htmlFor="active">(ativada)</label>
                                <FormInputField id="active" type="checkbox" name="active" />
                                <ErrorMessage name="active" component="p" className={style.errorMessage}/>
                            </ItemForm>
                        </div>
                        <div className={style.addBtnField} >
                            <ItemForm>
                                <ButtonToConfirm title={'Adicionar promoção'} icon={'Adicionar Promoção'} type={'submit'} />
                            </ItemForm>
                        </div>
                    </Form>
                </Formik>
                ||
                <LoadIndicator />  
            }
        </section>
    )
}