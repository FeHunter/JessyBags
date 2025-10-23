import { Formik, ErrorMessage, Form } from "formik";
import style from "./HomePageForm.module.css";
import * as yup from 'yup';
import { ButtonToConfirm } from "../../Buttons/Buttons";
import { useState } from "react";
import { toast } from "react-toastify";
import { FormInputField } from "../FormInputField";
import { FormSection } from "../FormSection";
import { ItemForm } from "../ItemForm";
import { SiteOptionForm } from "../SiteOptionForm/SiteOptionForm";

export function HomePageForm({ initialValues, getValues }) {

    const validation = yup.object({
        briefPresentation: yup.string().max(50).required(),
        briefAboutMe: yup.string().max(1000).required(),
    });

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validation}
            onSubmit={async (values) => {
            }}
        >
            <Form className={style.formContent}>
                {/* Main Banner */}
                <FormSection label={'Banner Principal'}>
                    <ItemForm>
                        <label htmlFor="banner_title">Título para o banner *</label>
                        <FormInputField id="banner_title" type="text" name="banner_title" placeholder="Título para o banner" />
                        <ErrorMessage name="banner_title" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        <label >Imagem do Banner * 'Resolução recomendada 1920 x 600' </label>
                        <input
                            name="presentationImage1" type="file" className={style.fieldInput}
                            onChange={(event) => {
                                // Acessar o arquivo selecionado
                                const file = event.target.files[0];
                                if (file) {
                                    setPresentationImage1(file);
                                }
                            }}
                        />
                        <ErrorMessage name="presentationImages" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        ***Colocar imagem para ilustrar como vai ficar
                    </ItemForm>
                </FormSection>
                {/* Informations Warnings */}
                <FormSection label={'Informações e Avisos'} >
                    <ItemForm>
                        <label htmlFor="info_1">1° Informação</label>
                        <FormInputField id="info_1" type="text" name="info_1" placeholder="Frete gratis acima de R$200" />
                        <ErrorMessage name="info_1" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="info_2">2° Informação</label>
                        <FormInputField id="info_2" type="text" name="info_2" placeholder="Parcele em até 6x" />
                        <ErrorMessage name="info_2" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="info_3">3° Informação</label>
                        <FormInputField id="info_3" type="text" name="info_3" placeholder="Troca fácil" />
                        <ErrorMessage name="info_3" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        ***Colocar imagem para ilustrar como vai ficar
                    </ItemForm>
                </FormSection>
                {/* Highlights Products */}
                <FormSection label={'Produtos em Destaque'}>
                    <ItemForm>
                        Escolher dois produtos previamente cadastrados
                    </ItemForm>
                </FormSection>
                {/* Action with Button */}
                <FormSection label={'Ação chamativo com botão de ação'}>
                    <ItemForm>
                        <label htmlFor="action_title">Título</label>
                        <FormInputField id="action_title" type="text" name="action_title" placeholder="10% Off na primeira compra" />
                        <ErrorMessage name="action_title" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="action_button_title">Título do Botão</label>
                        <FormInputField id="action_button_title" type="text" name="action_button_title" placeholder="Cadastra-se" />
                        <ErrorMessage name="action_button_title" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        ***Colocar imagem para ilustrar como vai ficar
                    </ItemForm>
                </FormSection>
                {/* Highlights Products */}
                <FormSection label={'6 Produtos para destaque'}>
                    <ItemForm>
                        Seleção dos produtos
                    </ItemForm>
                    <ItemForm>
                        ***Colocar imagem para ilustrar como vai ficar
                    </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon="Atualizar Dados" />
            </Form>
        </Formik>
    );
}
