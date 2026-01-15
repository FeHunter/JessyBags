import {  useEffect, useState } from "react";
import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import style from "./AdmPage.module.css";
import { AddItemForm } from "../../components/Forms/AddItemForm/AddItemForm";
import { SocialMediaForm } from "../../components/Forms/SocialMediaForm/SocialMediaForm";
import { AboutMeForm } from "../../components/Forms/AboutMeForm/AboutMeForm";
import { ButtonAdmHeader } from "../../components/Buttons/Buttons";
import { ContactsForm } from "../../components/Forms/ContactsForm/ContactsForm";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
import PagesRoutes from "../../assets/PagesRoutes";
import { HomePageForm } from "../../components/Forms/HomePageForm/HomePageForm";
import { AdmLoginForm } from "../../components/Forms/AdmLoginForm/AdmLoginForm";
import { EditProductPage } from "./EditProductPage";
import { NormalizePathToDataBase } from "../../utils/utils";
import { SelectOnTableWhere } from "../../services/supabase/supabaseActions";
import { supabase } from "../../services/supabase/supabaseClient";
import { DefaultPageLayout } from "../../components/default_page_layout/DefaultPageLayout";
import { SiteOptionForm } from "../../components/Forms/SiteOptionForm/SiteOptionForm";
import { Shipping } from "./Shipping";

export function AdmPage() {

    const navigate = useNavigate()
    const [visible, setVisible] = useState(1);

    // User
    const [user, setUser] = useState(null)
    useEffect( ()=>{
        supabase.auth.onAuthStateChange(async (event, session)=>{
            if (session){
                const { user } = session
                if (user) setUser(user)
            }
        })
    },[])

    // verify if user is admin
    const [isAdmin, setIsAdmin] = useState(false)
    useEffect(()=>{
        if (user) verifyAdmin ()
    }, [user])
    const verifyAdmin = async () => {
        const result = await SelectOnTableWhere('storeTest_admin', 'email', 'email', user.email)
        if (result.email == user.email) setIsAdmin(true)
    }
    
    useEffect(()=>{
        loadHomePage()
        loadAboutMeText()
        socialNetworksLinks()
        loadContacts()
    }, [visible])

    // SAVE ON FIREBASE NEW ITEM
    async function addNewProduct (product) {
    
    }

    // HOME PAGE
    const [homePage, setHomePage] = useState()
    async function loadHomePage (){
       
    }
    function uploadHomePage (values){
    }

    // SOCIAL MEDIA LINKS
    const [socialNetworks, setSocialNetworks] = useState()
    async function socialNetworksLinks (){
    
    }
    function uploadSocialNetworks (values){
    }

    // ABOUT ME TEXT
    const [aboutMeText, setAboutMeText] = useState()
    async function loadAboutMeText (){
    }
    function uploadAboutMeText (values){
    }

    // CONTACTS
    const [contacts, setContacts] = useState()
    async function loadContacts () {
    }
    async function uploadContacts (values){
    }
    
    return ( isAdmin &&
            <DefaultPageLayout
                header={<Header />}
                container={ <>
                    <section className={style.admPage}>
                        <ToastContainer/>
                        <div className={style.buttonArea}>
                            <ButtonAdmHeader onClick={() => setVisible(0)} label={<><i class="fa-solid fa-house"></i>Configurações do Site</>} />
                            <ButtonAdmHeader onClick={() => setVisible(1)} label={<><i class="fa-solid fa-house"></i>Home Page</>} />
                            <ButtonAdmHeader onClick={() => setVisible(2)} label={<><i class="fa-solid fa-bag-shopping"></i>Adicionar Produto</>} />
                            <ButtonAdmHeader onClick={() => setVisible(3)} label={<><i class="fa-solid fa-note-sticky"></i>Produtos</>} />
                            <ButtonAdmHeader onClick={() => setVisible(4)} label={<><i class="fa-solid fa-share-nodes"></i>Redes Sociais</>} />
                            <ButtonAdmHeader onClick={() => setVisible(5)} label={<><i class="fa-regular fa-address-card"></i>Sobre a empresa/mim</>} />
                            <ButtonAdmHeader onClick={() => setVisible(6)} label={<><i class="fa-regular fa-circle-check"></i>Opções de vendas na página do produto</>} />
                            <ButtonAdmHeader onClick={() => setVisible(7)} label={<><i class="fa-solid fa-dolly"></i>Gestão de Entregas</>} />
                        </div>
                        <div className={style.formsArea}>
                            {visible === 0 && (
                                <SiteOptionForm />
                            )}
                            {visible === 1 && (
                                <HomePageForm />
                            )}
                            {visible === 2 && (
                                <AddItemForm addNewProduct={addNewProduct} />
                            )}
                            {visible === 3 && (
                                <EditProductPage />
                            )}
                            {visible === 4 && (
                                <SocialMediaForm
                                    initialValues={socialNetworks ? {instagram: socialNetworks.instagram, facebook: socialNetworks.facebook, tiktok: socialNetworks.tiktok} : {instagram: '', facebook: '', tiktok: ''}}
                                    getValues={uploadSocialNetworks}
                                />
                            )}
                            {visible === 5 && (
                                <AboutMeForm
                                    initialValues={aboutMeText ? { description: aboutMeText.description, photosGallery: aboutMeText.photosGallery } : { description: '', photosGallery: [] }}
                                    readValues={uploadAboutMeText}
                                />
                            )}
                            {visible === 6 && (
                                <ContactsForm
                                    initialValues={contacts ? { email: contacts.email, phone1: contacts.phone1, phone2: contacts.phone2 } : { email: '', phone1: '', phone2: '' }}
                                    readValues={uploadContacts}
                                />
                            )}
                            {visible === 7 && (
                                <Shipping />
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
