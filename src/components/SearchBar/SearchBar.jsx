import { useEffect, useState } from 'react'
import style from './SearchBar.module.css'

export function SearchBar ({getValue}){

    const [value, setValue] = useState('')


    return (
        <div className={style.searchContainer}>
            <label htmlFor='searchBar' className={style.searchIcon}> <i class="fa-solid fa-magnifying-glass"></i> </label>
            <input
                className={style.inputField}
                type="text" name="searchBar" id="searchBar"
                value={value}
                onChange={(e) => {
                    setValue(e.target.value)
                    getValue(e.target.value)
                }}
            />
        </div>
    )
}