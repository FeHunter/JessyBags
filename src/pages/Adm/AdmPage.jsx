import {  useEffect, useState } from "react";
import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import style from "./AdmPage.module.css";
import { AddItemForm } from "../../components/Forms/AddItemForm/AddItemForm";
import { SocialMediaForm } from "../../components/Forms/SocialMediaForm/SocialMediaForm";
import { AboutMeForm } from "../../components/Forms/AboutMeForm/AboutMeForm";
import { ButtonAdmHeader } from "../../components/Buttons/Buttons";
import { AdditionalButtons } from "../../components/Forms/AdditionalButtons/AdditionalButtons";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
import PagesRoutes from "../../assets/PagesRoutes";
import { HomePageForm } from "../../components/Forms/HomePageForm/HomePageForm";
import { EditProductPage } from "./EditProductPage";
import { supabase } from "../../services/supabase/supabaseClient";
import { DefaultPageLayout } from "../../components/default_page_layout/DefaultPageLayout";
import { SiteOptionForm } from "../../components/Forms/SiteOptionForm/SiteOptionForm";
import { Shipping } from "./Shipping";
import { AdminCallEdgeFunctionActions } from "../../services/supabase/supabaseEdgeFunctionsCall";
import { SalesForm } from "../../components/Forms/SalesForm/SalesForm";
import { TermsForm } from "../../components/Forms/TermsForm/TermsForm";

export function AdmPage() {

    // VARIABLES
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [isAdmin, setIsAdmin] = useState(true) // turn true for test
    const [visible, setVisible] = useState(1);
    const [expand, setExpand] = useState(false)

    // USE EFFECTS
    useEffect( ()=>{
        supabase.auth.onAuthStateChange(async (event, session)=>{
            if (session){
                const { user } = session
                if (user) setUser(user)
            }
        })
    },[])
    // verify if user is admin
    useEffect(()=>{
        if (user) verifyAdmin ()
    }, [user])

    
    // FUNCTIONS
    const verifyAdmin = async () => {
        const body = {email: user.email}
        const res = await AdminCallEdgeFunctionActions('verifypermission', user.email, body)
        if (res && res?.data) setIsAdmin(res.data)
    }
    
    return ( isAdmin &&
            <DefaultPageLayout
                header={<Header />}
                container={ <>
                    <section className={expand && style.admPageExpanded || style.admPage} >
                        <ToastContainer/>
                        <div className={style.buttonArea} >
                            <button className={style.expandButton} onClick={()=>{ setExpand(!expand) }} >  </button>
                            <div className={style.buttonAreaBtns} >
                                <ButtonAdmHeader onClick={() => setVisible(0)} label={<><i class="fa-solid fa-house"></i>Configurações do Site</>} />
                                <ButtonAdmHeader onClick={() => setVisible(1)} label={<><i class="fa-solid fa-house"></i>Home Page</>} />
                                <ButtonAdmHeader onClick={() => setVisible(2)} label={<><i class="fa-solid fa-bag-shopping"></i>Adicionar Produto</>} />
                                <ButtonAdmHeader onClick={() => setVisible(3)} label={<><i class="fa-solid fa-note-sticky"></i>Produtos</>} />
                                <ButtonAdmHeader onClick={() => setVisible(4)} label={<><i class="fa-solid fa-share-nodes"></i>Contato</>} />
                                <ButtonAdmHeader onClick={() => setVisible(5)} label={<><i class="fa-regular fa-address-card"></i>Sobre a empresa/mim</>} />
                                <ButtonAdmHeader onClick={() => setVisible(6)} label={<><i class="fa-regular fa-circle-check"></i>Botões extras</>} />
                                <ButtonAdmHeader onClick={() => setVisible(7)} label={<><i class="fa-solid fa-tag"></i>Gestão de Promoções</>} />
                                <ButtonAdmHeader onClick={() => setVisible(8)} label={<><i class="fa-solid fa-dolly"></i>Gestão de Entregas</>} />
                                <ButtonAdmHeader onClick={() => setVisible(9)} label={<><i class="fa-regular fa-handshake"></i>Termos para uso</>} />
                            </div>
                        </div>
                        <div className={style.formsArea}>
                            {visible === 0 && (
                                <SiteOptionForm  user={user} />
                            )}
                            {visible === 1 && (
                                <HomePageForm user={user} />
                            )}
                            {visible === 2 && (
                                <AddItemForm />
                            )}
                            {visible === 3 && (
                                <EditProductPage user={user} />
                            )}
                            {visible === 4 && (
                                <SocialMediaForm user={user} />
                            )}
                            {visible === 5 && (
                                <AboutMeForm />
                            )}
                            {visible === 6 && (
                                <AdditionalButtons user={user} />
                            )}
                            {visible === 7 && (
                                <SalesForm />
                            )}
                            {visible === 8 && (
                                <Shipping />
                            )}
                            {visible === 9 && (
                                <TermsForm />
                            )}
                        </div>
                    </section>
                </> }
                footer={<Footer />}
            />
            ||
            <section>
                <p>Algo deu errado, contate o seu administrador responsável.</p>
                <p><button onClick={()=>{ navigate(PagesRoutes.HomePage) }}>Voltar</button></p>
            </section>
    )
}
