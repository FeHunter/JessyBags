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
  const [currentList, setCurrentList] = useState(filteredList || list)
  const [toShow, setToShow] = useState( filteredList || list )
  // Local list navigation
  const MAXTOSHOW = 9
  const [page, setPage] = useState(0)
  const [pageBtn, setPageBtn] = useState([])
  const [listPosition, setListPosition] = useState(0)

  useEffect(()=>{
    getSearchValue(searchBar)
  },[searchBar])
  useEffect(()=>{
    setCurrentList(filteredList || list)
    updatePagination(filteredList || list)
    setLoading(true)
    endLoading()
  },[list, filteredList])
  useEffect(()=>{
    endLoading()
  },[loading, searchParams])

  
  const endLoading = () => {
    // End loading
    if (loading){
      setTimeout(() => {
        setLoading(false)
      }, 100);
    }
  }
  const updatePagination = (list) => {
    const totalPages = Math.ceil(list.length / MAXTOSHOW)
    setPage(totalPages)
    const btn = Array.from({ length: totalPages }, (_, i) => i + 1)
    setPageBtn(btn)
    setListPosition(0) // Reset to first page
    showProducts(list, 0)
  }
  const changePageList = (pageNumber) => {
    const newPosition = (pageNumber - 1) * MAXTOSHOW
    setListPosition(newPosition)
    showProducts( currentList, newPosition)
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
  }
  const showProducts = (list, position) => {
    const toShow = list.slice(position, position + MAXTOSHOW)
    setToShow(toShow)
  }

  
  return (
    <section className={style.container}>
      <div className={style.headerContainer}>
        <div className={style.searchArea}>
            <SearchInput initialValue={searchParams} read={(value) => { setSearchBar(value) }} />
        </div>
        <div className={style.selectContainer}>
          <label htmlFor='listType'> {isGrade &&  <i className="fa-solid fa-table-cells-large"></i> || <i className="fa-solid fa-list"></i>} </label>
          <select
            name='listType'
            id='listType'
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
          return !loading && <ProductCard key={`item_card_${i}`} item={item} card_list={!isGrade} /> || <LoadingProductCard key={`product_item_card_${i}`} isList={isGrade}  />
        })}
      </div>
      <div className={style.footer} >
        {/* Never show "Página 1 de 0": with no pages yet, show a loading
            state instead of a broken pagination label. */}
        {page > 0
          ? <p>Página {(listPosition / MAXTOSHOW) + 1} de {page}</p>
          : <p>Carregando produtos…</p>
        }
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
