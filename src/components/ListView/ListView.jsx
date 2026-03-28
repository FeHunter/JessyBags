import { useEffect, useState } from 'react'
import style from './ListView.module.css'
import { ButtonListChange } from "../../components/Buttons/Buttons"
import { ProductCard } from '../ProdcutCard/ProductCard'
import { SearchInput } from '../Buttons/SearchInput'
import { LoadingProductCard } from '../LoadIndicator/LoadingProductCard'

export function ListView({ list=[] , filteredList = [], getSearchValue, searchParams = '' }) {

  const [loading, setLoading] = useState(false)
  const [searchBar, setSearchBar] = useState('')
  const [isGrade, setIsGrade] = useState(true)
  const [toShow, setToShow] = useState( list || [])
  const [filteredProducts, setFilteredProducts] = useState(list)
  // Local list navigation
  const MAXTOSHOW = 9
  const [page, setPage] = useState(0)
  const [pageBtn, setPageBtn] = useState([])
  const [listPosition, setListPosition] = useState(0)

  useEffect(()=>{
    getSearchValue(searchBar)
  },[searchBar])
  useEffect(()=>{
    updatePagination(list)
  },[list])
  useEffect(()=>{
    setToShow(filteredList)
    setLoading(true)
    // setFilteredProducts(filteredList)
  },[filteredList])
  useEffect(()=>{
    // End loading
    if (loading){
      setTimeout(() => {
        setLoading(false)
      }, 1);
    }
  },[loading])

  const updatePagination = (productsList) => {
    const totalPages = Math.ceil(productsList.length / MAXTOSHOW)
    setPage(totalPages)
    const btn = Array.from({ length: totalPages }, (_, i) => i + 1)
    setPageBtn(btn)
    setListPosition(0) // Reset to first page
    showProducts(productsList, 0)
  }

  const showProducts = (productsList, position) => {
      const toShow = productsList.slice(position, position + MAXTOSHOW)
      setToShow(toShow)
  }

  const changePageList = (pageNumber) => {
    const newPosition = (pageNumber - 1) * MAXTOSHOW
    setListPosition(newPosition)
    showProducts(filteredProducts, newPosition)
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
  }


  return (
    <section className={style.container}>
      <div className={style.headerContainer}>
        <div className={style.searchArea}>
            <SearchInput initialValue={searchParams} read={(value) => { setSearchBar(value) }} />
        </div>
        <div className={style.selectContainer}>
          <label htmlFor='listType'> {isGrade &&  <i class="fa-solid fa-table-cells-large"></i> || <i class="fa-solid fa-list"></i>} </label>
          <select
            name="listType"
            id="listType"
            className={style.selectType}
            onChange={(e) => setIsGrade(e.target.value === 'grade')}
          >
            <option value="grade" className={style.selectOption}>Grade </option>
            <option value="list" className={style.selectOption}>Lista</option>
          </select>
        </div>
      </div>
      <div className={isGrade ? style.grade : style.list}>
        {toShow && toShow.map((item, i) => {
          return !loading && <ProductCard key={`item_card_${i}`} item={item} card_list={!isGrade} /> || <LoadingProductCard isList={isGrade}  />
        })}
      </div>
      <div className={style.footer} >
        <p>Página {(listPosition / MAXTOSHOW) + 1} de {page}</p>
        <div className={style.listNavegationButtons}>
          { pageBtn.length > 0 ? pageBtn.map((btn, index) => {
              return (
                <ButtonListChange
                    key={`ButtonPageN_${index}`}
                    label={btn}
                    onClick={() => { changePageList(btn) }}
                />
              )
            })
            :
            <></>
          }
        </div>
      </div>
    </section>
  )
}
