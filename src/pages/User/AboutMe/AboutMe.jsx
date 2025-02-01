import { useState, useEffect } from "react";
import { Footer } from "../../../components/Footer/Footer";
import { Header } from "../../../components/Header/Header";
import style from "./AboutMe.module.css";
import { firebaseRoutes, loadFromtFirebase } from "../../../assets/Firebase";
import { SliderShow } from "../../../components/SliderShow/SliderShow";
import { loadAllImagesFromFolder, loadFromStorage, storageLoadRoutes } from "../../../assets/FBStorage/FirebaseStorageLoad";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";

export function AboutMe() {

    const [gallery, setGallery] = useState([])
    const [aboutMeText, setAboutMeText] = useState(null)
    const defaultImage = "./src/Images/no-image.png"

    useEffect(() => {
        loadAboutMeText()
        loadProductImage()
        loadGallary()
    }, []);

    // Carrega o texto da seção "About Me"
    async function loadAboutMeText() {
        try {
            const data = await loadFromtFirebase(firebaseRoutes.aboutMeTxt, false);
            setAboutMeText(data);
        } catch (error) {
            console.error("Erro ao carregar o texto sobre mim:", error);
        }
    }
    async function loadGallary(params) {
        try {
            const data = await loadAllImagesFromFolder(storageLoadRoutes.sliderAboutMe);
            // Extrai apenas os caminhos dos objetos recebidos
            const paths = data.map(item => item.url);
            // Define o estado com os caminhos extraídos
            setGallery(paths);
        } catch (error) {
            console.error("Erro ao carregar galeria:", error);
        }
    }

    // Carrega a imagem padrão do Firebase Storage
    const [aboutMeImage, setAboutMeImage] = useState(null)
    async function loadProductImage() {
        try {
            const urlImage = await loadFromStorage(storageLoadRoutes.aboutMeImage)
            if (urlImage){
                setAboutMeImage(urlImage)
            }
        } catch (error) {
            console.error("Error loading default image:", error)
        }
    }

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <section className={style.aboutMe}>
                    <div className={style.presentationContent}>
                        <img
                            className={style.presentationImage}
                            src={aboutMeImage ? aboutMeImage : defaultImage}
                            alt="La Lune Jessy's Bag About Me Image"
                        />
                        <div className={style.presentationTextContent}>
                            <h2>Sobre Nós</h2>
                            {aboutMeText ? (
                                <p style={{ whiteSpace: 'pre-wrap' }}>{aboutMeText.description}</p>
                            ) : (
                                <p><i className="fa-solid fa-gear"></i> carregando...</p>
                            )}
                        </div>
                    </div>
                    <div className={style.sliderContent}>
                        <SliderShow gallery={true} contentToShow={gallery} />
                    </div>
                </section>
            }
            footer={ <Footer />}
        />
    );
}
