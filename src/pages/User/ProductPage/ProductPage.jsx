import style from "./ProductPage.module.css";
import { Header } from "../../../components/Header/Header";
import { Footer } from "../../../components/Footer/Footer";
import { ButtonToBuy, FieldNumber } from "../../../components/Buttons/Buttons";
import { useEffect, useState } from "react";
import { ProdcutCard } from "../../../components/ProdcutCard/ProdcutCard";
import { useNavigate, useParams } from "react-router-dom";
import PagesRoutes from "../../../assets/PagesRoutes";
import { loadProducts } from "../../../assets/Firebase";
import { Loading } from "../../../assets/Loading";
import { loadAllImagesFromFolder, loadFromStorage, storageLoadRoutes } from "../../../assets/FBStorage/FirebaseStorageLoad";
import { ImagesContent } from "../../../components/ImagesContent/ImagesContent";
import { getDatabase, ref, get, set, update } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { toast, ToastContainer } from "react-toastify";
import { LoadIndicator } from "../../../components/LoadIndicator/LoadIndicator";
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { ConverterParaReal } from "../../../utils/utils";
import { QtdControl } from "../../../components/default/qtd_control/QtdControl";
import { PaymentOptions } from "../../../components/default/qtd_control/payment_options/PaymentOptions";

export function ProductPage (){

    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true)

    const [allItems, setAllItems] = useState([])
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

    // Load Similar products - only 4 Items from local JSON
    useEffect(()=>{
        if (allItems.length < 3){
            try {
                const randomStart = Math.floor(Math.random() * (allProducts.length - 4)); 
                let onlyFour = [];
                for (let i= randomStart; i < randomStart + 4; i++){
                    onlyFour.push(allProducts[i]);
                }
                setAllItems(onlyFour);
            }catch (error){
                console.log(error)
            }
        }
    }, [allProducts])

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
                        <div>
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
                        <div>
                            <div className={style.productInformations}>
                                <h2 className={style.productName}>{product.name}</h2>
                                <p className={style.productPrice}>{ConverterParaReal(product.price)}</p>
                                <p><PaymentOptions customStyle={style.paymentOptions} price={product.price} /></p>
                            </div>
                        </div>
                    </section>

                    <section className={style.body}>
                        {/* Similar Products */}
                        <div className={style.similarProductsContent}>
                            <h2>Similares</h2>
                            <div className={style.productsContent}>
                                {allItems && allItems.map((item, index) => {
                                    if (item){
                                        return <ProdcutCard key={`Product_Card_${index}`} item={item} />
                                    }})
                                    ||
                                    <LoadIndicator />
                                }
                            </div>
                        </div>
                    </section>
                </section>
            }
            footer={<Footer/>}
        />
    )
}

