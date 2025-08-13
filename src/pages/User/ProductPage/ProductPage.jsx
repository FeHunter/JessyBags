import style from "./ProductPage.module.css";
import { Header } from "../../../components/Header/Header";
import { Footer } from "../../../components/Footer/Footer";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PagesRoutes from "../../../assets/PagesRoutes";
import { loadProducts } from "../../../assets/Firebase";
import { Loading } from "../../../assets/Loading";
import { loadAllImagesFromFolder, storageLoadRoutes } from "../../../assets/FBStorage/FirebaseStorageLoad";
import { getDatabase, ref, get, set, update } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { toast, ToastContainer } from "react-toastify";
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { ConverterParaReal } from "../../../utils/utils";
import { PaymentOptions } from "../../../components/default/payment_options/PaymentOptions";
import { Dropdonw } from "../../../components/default/dropdown/Dropdonw";
import { SliderShow } from "../../../components/default/slider_show/SliderShow";
import { CommentCard } from "../../../components/comment_card/CommentCard";

export function ProductPage (){

    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true)

    const [allProducts, setAllProducts] = useState({})
    const [product, setProduct] = useState({})
    const [amount, setAmount] = useState(1)

    // Images
    const [currentImg, setCurrentImg] = useState(0)
    const [productImages, setProductImages] = useState([])
    const [changeImgAnimation, SetChangeAnimation] = useState('')

    useEffect(()=>{
        getProducts()
    },[]);

    // Load Requested product
    const getProducts = async () => {
        try {
            setLoading(true)
            const products = await loadProducts()
            setAllProducts(products)
            const index = products.findIndex((product) => product.id == id) // GET PRODUCT INDEX
            setProduct(products[index])
            // end load and fix scroll position
            window.scroll({
                behavior: 'smooth',
                 top: 0
            })
        }catch (error){
            console.log(error)
        }finally {
            setLoading(false)
        }
    }

    // Local cart handling
    const AddToCart = async () => {
        const user = getAuth();  // Obter a instância do usuário autenticado
        if (!user.currentUser) {
            toast("Você precisa estar autenticado para adicionar itens ao carrinho.");
            return;
        }
    
        const item = product; // Usar o produto carregado para adicionar ao carrinho
        
        try {
            const db = getDatabase();
            const userCartRef = ref(db, `users/${user.currentUser.uid}/cart`);
            
            // Obter o carrinho atual do usuário
            const cartSnapshot = await get(userCartRef);
            const currentCart = cartSnapshot.exists() ? cartSnapshot.val() : [];
    
            // Verificar se o produto já está no carrinho
            const productIndex = currentCart.findIndex(cartItem => (cartItem.id === item.id));
    
            let updatedCart;
    
            if (productIndex !== -1) {
                // Produto já está no carrinho, incrementa a quantidade
                updatedCart = currentCart.map((cartItem, index) =>
                    index === productIndex
                        ? { ...cartItem, amount: cartItem.amount + amount }
                        : cartItem
                );
            } else {
                // Produto ainda não está no carrinho, adiciona ao carrinho
                const newProduct = { ...item, amount: amount };
                updatedCart = [...currentCart, newProduct];
            }
    
            // Atualiza o carrinho no Firebase
            await set(userCartRef, updatedCart);
    
            // toast("Produto adicionado ao carrinho com sucesso!");
            navigate(PagesRoutes.Cart);
        } catch (error) {
            console.error("Erro ao adicionar produto ao carrinho:", error);
            // alert("Ocorreu um erro ao adicionar o produto ao carrinho.");
        }
    }

    useEffect(()=>{
        loadProductImages()
    },[product])
    const loadProductImages = async () => {
        if (product){
            const images = await loadAllImagesFromFolder(`${storageLoadRoutes.productsSliderImages}/${product.name}/`)
            setProductImages(images)
        }
    }

    const changeCurrentImg = (operatorString) => {
        let scrollTo = null // para rolar até a imagem
        if (operatorString === "+"){
            if (currentImg < productImages.length-1){
                setCurrentImg(c => c += 1)
                scrollTo = document.getElementById(`product_img_${currentImg+1}`)
            } else {
                setCurrentImg(0)
                scrollTo = document.getElementById(`product_img_${0}`)
            }
        }
        if (operatorString === "-"){
            if (currentImg > 0){
                setCurrentImg(c => c -= 1)
                scrollTo = document.getElementById(`product_img_${currentImg-1}`)
            }  else {
                setCurrentImg(productImages.length-1)
                scrollTo = document.getElementById(`product_img_${productImages.length-1}`)
            }
        }
        // Scroll até a imagem
        if (scrollTo){
            const currentY = window.scrollY
            scrollTo.scrollIntoView({ behavior: 'smooth', inline: 'center' })
            window.scrollTo({ top: currentY, left: window.scrollX })
        }
        // aplicar animação
        SetChangeAnimation(style.imageAnimation)
        setTimeout(() => {
            SetChangeAnimation('')
        }, 300);
    }
    const changeCurrentImgByIndex = (index) => {
        setCurrentImg(index)
        // aplicar animação
        SetChangeAnimation(style.imageAnimation)
        setTimeout(() => {
            SetChangeAnimation('')
        }, 300);
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.productPage}>
                    <ToastContainer/>
                    {/* HEADER */}
                    <section className={style.header}>
                        {/* Imagens */}
                        <div className={style.productImages}>
                            <div className={style.imageContainer}>
                                <img className={`${style.image} ${changeImgAnimation}`} src={productImages[currentImg]?.url} />
                                <span className={style.imageChangeButtonLeft} onClick={()=>{changeCurrentImg("+")}}>
                                    <i class="fa-solid fa-chevron-right"></i>
                                </span>
                                <span className={style.imageChangeButtonRight} onClick={()=>{changeCurrentImg("-")}} >
                                    <i class="fa-solid fa-chevron-left"></i>
                                </span>
                            </div>
                            <div className={style.imageSlider}>
                                {
                                    productImages.map((img, index) => {
                                        return <img
                                            onClick={()=>{ changeCurrentImgByIndex(index) }}
                                            className={`${style.smallImage} ${index !== currentImg && style.smallImageOff}`}
                                            src={img.url} key={`product_img_${index}`}
                                            id={`product_img_${index}`}
                                        />
                                    })
                                }
                            </div>
                        </div>
                        {/* Informações */}
                        <div className={style.productInformations}>
                            <div>
                                <h2 className={style.productName}>{product.name}</h2>
                                <p className={style.productPrice}>{ConverterParaReal(product.price)}</p>
                                <p><PaymentOptions customStyle={style.paymentOptions} price={product.price} /></p>
                            </div>
                            {/* Pagamentos */}
                            <div className={style.productPayment}>
                                <button className={style.addToCartButton} onClick={()=>{ AddToCart() }} >Adicionar ao Carrinho</button>
                            </div>
                        </div>
                    </section>

                    {/* BODY */}
                    <section className={style.body}>
                        {/* Descrição */}
                        <div className={style.productAbout}>
                            <Dropdonw icon={<i class="fa-solid fa-file-lines"></i>} label={"Descrição"} startOpen={true} >
                                <div>
                                    <p>Descrição do produto</p>
                                </div>
                            </Dropdonw>
                        </div>
                        {/* Comentários */}
                        <div className={style.commentsContent}>
                            <SliderShow
                                label={"Comentários"}
                                itens={[
                                    <CommentCard
                                        comment={{
                                            nome: "Bruna M.",
                                            img: "https://images.pexels.com/photos/19979648/pexels-photo-19979648/free-photo-of-oculos-escuros-oculos-de-sol-mulher-de-pe.jpeg",
                                            text: "Rocomendo demais! Os óculos são incríveis."
                                        }}
                                    />,
                                    <CommentCard
                                        comment={{
                                            nome: "Emilly P.",
                                            img: "https://images.pexels.com/photos/29721676/pexels-photo-29721676/free-photo-of-mulher-estilosa-ao-ar-livre-com-oculos-e-batom-vermelho.jpeg",
                                            text: "Rocomendo demais! Os óculos são incríveis."
                                        }}
                                    />,
                                    <CommentCard
                                        comment={{
                                            nome: "Carlos M.",
                                            img: "https://images.pexels.com/photos/25078868/pexels-photo-25078868/free-photo-of-menino-brasileiro-em-sao-paulo.jpeg",
                                            text: "Rocomendo demais! Os óculos são incríveis."
                                        }}
                                    />,
                                ]}
                            />
                        </div>
                    </section>
                </section>
            }
            footer={<Footer/>}
        />
    )
}

