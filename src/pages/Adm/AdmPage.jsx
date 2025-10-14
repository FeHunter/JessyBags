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
                            <ButtonAdmHeader onClick={() => setVisible(0)} label={<><i class="fa-solid fa-house"></i>Home Page</>} />
                            <ButtonAdmHeader onClick={() => setVisible(1)} label={<><i class="fa-solid fa-bag-shopping"></i>Add new Product</>} />
                            <ButtonAdmHeader onClick={() => setVisible(2)} label={<><i class="fa-solid fa-note-sticky"></i>Albums</>} />
                            <ButtonAdmHeader onClick={() => setVisible(3)} label={<><i class="fa-solid fa-share-nodes"></i>Social Links</>} />
                            <ButtonAdmHeader onClick={() => setVisible(4)} label={<><i class="fa-regular fa-address-card"></i>About me</>} />
                            <ButtonAdmHeader onClick={() => setVisible(5)} label={<><i class="fa-regular fa-envelope"></i>Contacts</>} />
                        </div>
                        <div className={style.formsArea}>
                            {visible === 0 && (
                                <>
                                    <p className={style.formTitle}><i class="fa-solid fa-house"></i> Home Page</p>
                                    <HomePageForm
                                        initialValues={homePage ? { briefPresentation: homePage.briefPresentation, presentationImages: homePage.presentationImages, briefAboutMe: homePage.briefAboutMe, aboutMeCoverImage: homePage.aboutMeCoverImage, workImagesSlider: homePage.workImagesSlider } : { briefPresentation: '', presentationImages: [], briefAboutMe: '', aboutMeCoverImage: [], workImagesSlider: [] }}
                                        getValues={uploadHomePage}
                                    />
                                </>
                            )}
                            {visible === 1 && (
                                <>
                                    <p className={style.formTitle}><i class="fa-solid fa-bag-shopping"></i> Register new product</p>
                                    <AddItemForm addNewProduct={addNewProduct} />
                                </>
                            )}
                            {visible === 2 && (
                                <>
                                    <p className={style.formTitle}><><i class="fa-solid fa-note-sticky"></i>Albums</></p>
                                    <EditProductPage />
                                </>
                            )}
                            {visible === 3 && (
                                <>
                                    <p className={style.formTitle}><i class="fa-solid fa-share-nodes"></i> Social Links</p>
                                    <SocialMediaForm
                                        initialValues={socialNetworks ? {instagram: socialNetworks.instagram, facebook: socialNetworks.facebook, tiktok: socialNetworks.tiktok} : {instagram: '', facebook: '', tiktok: ''}}
                                        getValues={uploadSocialNetworks}
                                    />
                                </>
                            )}
                            {visible === 4 && (
                                <>
                                    <p className={style.formTitle}><i class="fa-regular fa-address-card"></i> About Me</p>
                                    <AboutMeForm
                                        initialValues={aboutMeText ? { description: aboutMeText.description, photosGallery: aboutMeText.photosGallery } : { description: '', photosGallery: [] }}
                                        readValues={uploadAboutMeText}
                                    />
                                </>
                            )}
                            {visible === 5 && (
                                <>
                                    <p className={style.formTitle}><i class="fa-regular fa-envelope"></i> Contacts</p>
                                    <ContactsForm
                                        initialValues={contacts ? { email: contacts.email, phone1: contacts.phone1, phone2: contacts.phone2 } : { email: '', phone1: '', phone2: '' }}
                                        readValues={uploadContacts}
                                    />
                                </>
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
