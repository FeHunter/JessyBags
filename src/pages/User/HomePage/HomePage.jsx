import { Header } from "../../../components/Header/Header";
import { ImagesContent } from "../../../components/ImagesContent/ImagesContent";
import { PageTitle } from "../../../components/PageTitle/PageTitle";
import { ProdcutCard } from "../../../components/ProdcutCard/ProdcutCard";
import style from "./HomePage.module.css";
import { useEffect, useState } from "react";
import { Footer } from "../../../components/Footer/Footer";
import { SliderShow } from "../../../components/SliderShow/SliderShow";
import { firebaseRoutes, loadFromtFirebase } from "../../../assets/Firebase";
import PagesRoutes from "../../../assets/PagesRoutes";
import { useNavigate } from "react-router-dom";
import { loadAllImagesFromFolder, loadFromStorage, storageLoadRoutes } from "../../../assets/FBStorage/FirebaseStorageLoad";
import { Loading } from "../../../assets/Loading";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";

export function HomePage() {
    
    const navigate = useNavigate();

    const [highlightsProducts, setHighlightsProducts] = useState([]);
    const [storageImages, setStorageImages] = useState({});
    const [homePage, setHomePage] = useState();
    const [gallery, setGallery] = useState([]);

    useEffect(() => {
        loadCartItems()
        loadHomePage()
        loadDefaultImage()
        loadGallary()
    }, []);

    // Load Items from Firebase
    async function loadCartItems() {
        const data = await loadFromtFirebase(firebaseRoutes.products, true);
        if (data){
            const highlight = data.slice(0, 3); // Get only the first 3 products
            setHighlightsProducts(highlight);
        }
    }

    // Load Home Page Data
    async function loadHomePage() {
        const data = await loadFromtFirebase(firebaseRoutes.homePage, false);
        setHomePage(data);
    }

    // load slider gallery
    async function loadGallary(params) {
        try {
            const data = await loadAllImagesFromFolder(storageLoadRoutes.sliderHomePage);
            // Extrai apenas os caminhos dos objetos recebidos
            const paths = data.map(item => item.url);
            // Define o estado com os caminhos extraídos
            setGallery(paths);
        } catch (error) {
            console.error("Erro ao carregar galeria:", error);
        }
    }

    // Load default image from Firebase Storage
    const defaultImage = "./src/Images/no-image.png"
    async function loadDefaultImage() {
        try {
            const urlImg1 = await loadFromStorage(storageLoadRoutes.presentationImage1);
            const urlImg2 = await loadFromStorage(storageLoadRoutes.presentationImage2);
            const urlImg3 = await loadFromStorage(storageLoadRoutes.presentationImage3);
            const myWorkCoverImage = await loadFromStorage(storageLoadRoutes.myWorkCoverImage);
            setStorageImages((prev) => ({ ...prev, presentationImage1: urlImg1, presentationImage2: urlImg2, presentationImage3: urlImg3, myWorkCoverImage: myWorkCoverImage }));
        } catch (error) {
            console.error("Error loading default image:", error);
        }
    }

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <section className={style.homePage}>
                    {/* <PageTitle/> */}
                    {/* Cover content - ABOUT */}
                    <section>
                        <div className={style.aboutUsContent}>
                            <div className={style.aboutUsImages}>
                                {storageImages &&
                                    <img className={style.homePageBanner} src={"https://images.pexels.com/photos/343720/pexels-photo-343720.jpeg"} alt={"imagem cover homepage"} />
                                    // <img className={style.homePageBanner} src={storageImages.presentationImage1} alt={"imagem cover homepage"} />
                                    // <>
                                    //     <div className={style.imagesMobile}>
                                    //         <ImagesContent src={storageImages.presentationImage1} alt={"Jessy'Bag FronPage image 1"} />
                                    //     </div>
                                    //     <div className={style.imagesDesktop}>
                                    //         <ImagesContent src={storageImages.presentationImage1} alt={"Jessy'Bag FronPage image 1"} />
                                    //         <div className={style.imagesDesktopSideImages}>
                                    //             <div></div>
                                    //             <ImagesContent src={storageImages.presentationImage3} alt={"Jessy'Bag FronPage image 3"} />
                                    //             <ImagesContent src={storageImages.presentationImage2} alt={"Jessy'Bag FronPage image 2"} />
                                    //         </div>
                                    //     </div>
                                    // </>
                                }
                            </div>
                            <div className={style.aboutUsContentText}>
                                <p>{homePage ? homePage.briefPresentation : <></>}</p>
                            </div>
                        </div>
                    </section>

                    {/* Highlights Products */}
                    <section className={style.highlightsProducts}>
                        {highlightsProducts.length > 0 ? (
                            highlightsProducts.map((item, index) => (
                                <ProdcutCard item={item} key={`Product_HighLight_${index}`} />
                            ))
                        ) : (
                            <Loading/>
                        )}
                    </section>

                    {/* My Works */}
                    <section className={style.highlightsProducts}>
                        <div className={style.myWorkContent}>
                            <div className={style.myWorkPhoto}>
                                <ImagesContent src={storageImages ? storageImages.myWorkCoverImage : defaultImage} alt="My Work image" />
                                {/* <img src={storageImages ? storageImages.myWorkCoverImage : defaultImage} alt="My Work image" /> */}
                            </div>
                            <div className={style.myWorkText}>
                                <h2>Nossas Bolsas</h2>
                                <p>{homePage ? homePage.briefAboutMe : '...'}</p>
                                <button onClick={() => navigate(PagesRoutes.AboutMe)}>Ver mais...</button>
                            </div>
                            <div className={style.myWorkGallery}>
                                <SliderShow
                                    contentToShow={gallery}
                                    gallery={true}
                                />
                            </div>
                        </div>
                    </section>
                </section>
            }
            footer={<Footer/>}
        />
    );
}
