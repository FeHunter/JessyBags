import { useEffect, useState } from 'react'
import style from './SearchBar.module.css'
import { VerticalTab } from '../Tabs/VerticalTab/VerticalTab'

// firebase
import { getDatabase, ref, query, orderByKey, startAt, endAt, get, onValue } from "firebase/database";
import { firebaseDBPath } from '../../assets/Firebase';
import { CardItem } from '../user/cart_page/CardItem';
import { ProductsList } from '../../pages/User/ProductsList/ProductsList';
import { ConverterParaReal } from '../../utils/utils';

export function SearchBar (){

    const [openTab, setOpenTab] = useState(false)
    const [value, setValue] = useState('')
    const [resultList, setResultList] = useState(null)

    useEffect(()=>{
        searchProducts(value)
    },[value])

    const searchProducts = async (searchTerm) => {
        if (searchTerm){
            const db = getDatabase();
            const productsRef = ref(db, firebaseDBPath().ProductsList)

            // Consulta para pegar produtos que começam com o termo pesquisado
            const productsQuery = query(
                productsRef,
                orderByKey(),
                startAt(searchTerm.toLowerCase()),
                endAt(searchTerm.toLowerCase() + "\uf8ff") // "\uf8ff" força o Firebase a pegar todas as chaves com o prefixo digitado
            )

            onValue(productsQuery, (snapshot) => {
                if (snapshot.exists()){
                    const r = Object.values(snapshot.val())
                    setResultList(r)
                }
            })
        }else {
            setResultList([])
        }
    }

    const ResultCard = (item) => {
        return (
            <div className={style.ResultCard}>
                <img src="" alt="" srcset="" />
                <p>{item.name}</p>
                <p>{ConverterParaReal(item.price)}</p>
            </div>
        )
    }

    return (
        <div className={style.searchContainer}>
            <span className={style.searchIcon} onClick={()=>{setOpenTab(true)}}> <i class="fa-solid fa-magnifying-glass"></i> </span>
            <VerticalTab
                title={"Pesquisar"}
                controllerTab={openTab}
                onClick={()=>{setOpenTab(false)}}
                body={
                    <section className={style.bodyContainer}>
                        <div className={style.searchBox}>
                            <input
                                className={style.inputField}
                                type="text" name="searchBar" id="searchBar"
                                placeholder='pesquisar...'
                                value={value}
                                onChange={(e) => {
                                    setValue(e.target.value)
                                }}
                                onBlur={(e)=>{searchProducts(e.target.value)}}
                            />
                            <span className={style.searchIconOnBox}> <i class="fa-solid fa-magnifying-glass"></i> </span>
                        </div>
                        <div className={style.resultContainer}>
                            { value && <p>Resultados:</p> }
                            {
                                resultList?
                                    resultList.map((item, _) => {
                                        return ResultCard(item)
                                    })
                                :
                                <p >Sem resultados</p>
                            }
                        </div>
                    </section>
                }
            />
        </div>
    )
}