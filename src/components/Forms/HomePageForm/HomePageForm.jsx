import { Formik, ErrorMessage, Field, Form } from "formik";
import style from "./HomePageForm.module.css";
import * as yup from 'yup';
import { ButtonToConfirm } from "../../Buttons/Buttons";
import { useState } from "react";
import { deleteAllFilesInFolder, storageLoadRoutes, storageUploaddRoutes, uploadToStorage } from "../../../assets/FBStorage/FirebaseStorageLoad";
import { toast } from "react-toastify";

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
                <section className={style.formSections}>
                    <p className={style.formSectionsLabel}>Banner Principal</p>
                    <div className={style.itemForm}>
                        <label htmlFor="banner_title">Título para o banner *</label>
                        <Field className={style.fieldInput} id="banner_title" type="text" name="banner_title" placeholder="Título para o banner" />
                        <ErrorMessage name="banner_title" component="p" className={style.errorMessage} />
                    </div>
                    <div className={style.itemForm}>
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
                    </div>
                    <div className={style.itemForm}>
                        ***Colocar imagem para ilustrar como vai ficar
                    </div>
                </section>
                {/* Informations Warnings */}
                <section className={style.formSections}>
                    <p className={style.formSectionsLabel}>Informações e Avisos</p>
                    <div className={style.itemForm}>
                        <label htmlFor="info_1">1° Informação</label>
                        <Field className={style.fieldInput} id="info_1" type="text" name="info_1" placeholder="Frete gratis acima de R$200" />
                        <ErrorMessage name="info_1" component="p" className={style.errorMessage} />
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="info_2">2° Informação</label>
                        <Field className={style.fieldInput} id="info_2" type="text" name="info_2" placeholder="Parcele em até 6x" />
                        <ErrorMessage name="info_2" component="p" className={style.errorMessage} />
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="info_3">3° Informação</label>
                        <Field className={style.fieldInput} id="info_3" type="text" name="info_3" placeholder="Troca fácil" />
                        <ErrorMessage name="info_3" component="p" className={style.errorMessage} />
                    </div>
                    <div className={style.itemForm}>
                        ***Colocar imagem para ilustrar como vai ficar
                    </div>
                </section>
                {/* Highlights Products */}
                <section className={style.formSections}>
                    <p className={style.formSectionsLabel}>Produtos em Destaque</p>
                    <div className={style.itemForm}>
                        Escolher dois produtos previamente cadastrados
                    </div>
                </section>
                {/* Action with Button */}
                <section className={style.formSections}>
                    <p className={style.formSectionsLabel}>Ação chamativo com botão de ação</p>
                    <div className={style.itemForm}>
                        <label htmlFor="action_title">Título</label>
                        <Field className={style.fieldInput} id="action_title" type="text" name="action_title" placeholder="10% Off na primeira compra" />
                        <ErrorMessage name="action_title" component="p" className={style.errorMessage} />
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="action_button_title">Título do Botão</label>
                        <Field className={style.fieldInput} id="action_button_title" type="text" name="action_button_title" placeholder="Cadastra-se" />
                        <ErrorMessage name="action_button_title" component="p" className={style.errorMessage} />
                    </div>
                    <div className={style.itemForm}>
                        ***Colocar imagem para ilustrar como vai ficar
                    </div>
                </section>
                {/* Highlights Products */}
                <section className={style.formSections}>
                    <p className={style.formSectionsLabel}>6 Produtos para destaque</p>
                    <div className={style.itemForm}>
                        Seleção dos produtos
                    </div>
                    <div className={style.itemForm}>
                        ***Colocar imagem para ilustrar como vai ficar
                    </div>
                </section>
                <section className={style.formSections}>
                    <div className={style.itemForm}>
                        <ButtonToConfirm type="submit" icon="Update" />
                    </div>
                </section>
            </Form>
        </Formik>
    );
}
