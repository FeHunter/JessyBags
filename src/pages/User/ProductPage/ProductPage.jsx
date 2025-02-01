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

export function ProductPage (){

    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true)

    const [allItems, setAllItems] = useState([])
    const [allProducts, setAllProducts] = useState({})
    const [product, setProduct] = useState({})
    const [amount, setAmount] = useState(1)

    // Images
    const [currentImg, setCurrentImg] = useState(null)
    const [proudctCover, setProductCover] = useState(null)
    const [productImages, setProductImages] = useState([])

    useEffect(()=>{
        getProducts()
    },[]);

    // Load product cover
    useEffect(()=>{
        if (!product.imgCoverLink || product.imgCoverLink === ''){
            loadProductImage()
        }
    },[loading])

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
            alert("Você precisa estar autenticado para adicionar itens ao carrinho.");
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

    // Images Funcs
    async function loadProductImage() {
        const coverUrl = `${storageLoadRoutes.productsImages}${product.name+product.id}.png`
        try {
            setLoading(true)
            const urlImgage = await loadFromStorage(coverUrl)
            setCurrentImg(urlImgage)
            setProductCover(urlImgage)
        } catch (error) {
            console.error("Error loading default image:", error)
            return 'https://firebasestorage.googleapis.com/v0/b/lalunejessybags.appspot.com/o/Default%2Fno-image.png?alt=media&token=663cdaa5-ce87-41ff-b2da-1dddfd28711b'
        }
        finally {
            setLoading(false)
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
    const changeCurrentImg = (img) => {
        setCurrentImg(img)
    }

    const addAmount = () => {
        setAmount(amount => amount += 1)
    }
    const removeAmount = () => {
        if (amount > 1){
            setAmount(amount => amount -= 1)
        }
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.productPage}>
                    <ToastContainer/>
                    {/* Product Information */}
                    <div className={style.headerInformations}>
                        <ImagesContent
                            customStyle={style.productImage}
                            src={currentImg}
                            alt={`${product.name}_image`}
                        />
                        <div className={style.productInformation}>
                            <>
                                <p className={style.productType}>{product.type}</p>
                                <p className={style.productName}>{product.name}</p>
                                <p className={style.productPrice}>${product.price}</p>
                                <p className={style.productDescription}>{product.description}</p>
                            </>
                            <div className={style.productActionsContent}>
                                <div className={style.amountController}>
                                    <i class="fa-solid fa-circle-minus" onClick={removeAmount}></i>
                                    <p className={style.amountText}>{amount}</p>
                                    <i class="fa-solid fa-circle-plus" onClick={addAmount}></i>
                                </div>
                                <ButtonToBuy label={"Buy"} onClick={AddToCart} />
                            </div>
                        </div>
                    </div>
                    {/* Product Images */}
                    <div className={style.imagesContent}>
                        <div className={style.allImagesContent}>
                            {
                                productImages && productImages.length > 0 ?
                                    productImages.map((img, index) => {
                                        return <img src={img.url} alt={`product_image`} width={'20%'} key={`img_product_${index}`} onClick={()=>{changeCurrentImg(img.url)}} />
                                    })
                                :
                                    <></>
                            }
                        </div>
                    </div>
                    {/* Similar Products */}
                    <div className={style.similarProductsContent}>
                        <h2>Mais Bolsas</h2>
                        <div className={style.productsContent}>
                            {
                                allItems ?
                                    allItems.map((item, index) => {
                                        if (item){
                                            return <ProdcutCard
                                                key={`Product_Card_${index}`}
                                                item={item}
                                            />
                                        }
                                    })
                                :
                                <LoadIndicator />
                            }
                        </div>
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}

