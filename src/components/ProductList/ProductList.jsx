import { useEffect, useState } from 'react'
import style from './ProductList.module.css'
import { ProductCard } from '../ProdcutCard/ProductCard'
import { SearchInput } from '../Buttons/SearchInput'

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
                <SearchInput read={(value)=>{ setSearch(value) }} />
                <select name="type" id="type" className={style.selectType} onChange={(type)=>{ setIsGrade(type.target.value == "list" ? false : true) }}>
                    <option value="grade" className={style.selectOption}>Grade</option>
                    <option value="list" className={style.selectOption}>Lista</option>
                </select>
            </div>
            <div className={isGrade ? style.grade : style.list}>
                {list && list.map((item, i)=>{
                    return <ProductCard key={`product_card_${i}`} item={item} card_list={!isGrade} />
                })}
            </div>
        </article>
    )
}