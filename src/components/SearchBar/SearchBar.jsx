import { useEffect, useState } from 'react'
import style from './SearchBar.module.css'
import { VerticalTab } from '../Tabs/VerticalTab/VerticalTab'

export function SearchBar (){

    const [openTab, setOpenTab] = useState(false)
    const [value, setValue] = useState('')

    const goToProducts = () => {
        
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
                    </section>
                }
            />
        </div>
    )
}