import { useEffect, useState } from 'react'
import style from './ProductList.module.css'
import { ProdcutCard } from '../ProdcutCard/ProdcutCard'
import { ProdcutCardList } from '../ProdcutCard/ProdcutCardList'

export function ProductList ({list, searchFor = '', setFilterBySearch}){

    const [search, setSearch] = useState(searchFor)
    useEffect(()=>{
        if (searchFor == 'none') setSearch('')
        else setSearch(searchFor)
    },[searchFor])

    // Return value of input to search filter
    useEffect(()=>{
        setFilterSearch()
    }, [search])
    const setFilterSearch = () => {
        setFilterBySearch(search)
    }

    const [isGrade, setIsGrade] = useState(true)

    return (
        <article className={style.container}>
            <div className={style.title}>
                {isGrade && <p>Visualização em Grade</p> || <p>Visualização em Lista</p>}
                <div className={style.searchInput}>
                    <input type="text" placeholder='Pesquisar produtos...'
                        value={search} onChange={(e)=>{ setSearch(e.target.value) }}
                    />
                    <span> <i className="fa-solid fa-magnifying-glass"></i> </span>
                </div>
                <select name="type" id="type" className={style.selectType} onChange={(type)=>{ setIsGrade(type.target.value == "list" ? false : true) }}>
                    <option value="grade" className={style.selectOption}>Grade</option>
                    <option value="list" className={style.selectOption}>Lista</option>
                </select>
            </div>
            <div className={isGrade ? style.grade : style.list}>
                {list && list.map((item, i)=>{
                    return (<>{
                        isGrade ? 
                        <ProdcutCard
                            key={`Product_Card_${i}`}
                            item={item}
                            addToCartFunc={() => addItemToCart(item)}
                        />
                        :
                        <ProdcutCardList
                            key={`Product_Card_list_${i}`}
                            item={item}
                            addToCartFunc={() => addItemToCart(item)}
                        />
                    }</>)
                })}
            </div>
        </article>
    )
}