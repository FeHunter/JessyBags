import { useState } from 'react'
import style from './ListView.module.css'

export function ListView({ list=[], gradeComponent, listComponent }) {
  const [isGrade, setIsGrade] = useState(true)

  return (
    <section className={style.container}>
      <div className={style.headerContainer}>
        <div className={style.searchArea}>
            <span className={style.searchIconOnBox}> <i class="fa-solid fa-magnifying-glass"></i> </span>
            <input className={style.inputField} type="text" name="searchBar" id="searchBar" placeholder='Buscar por produtos' />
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
        {list && list.map((item, i) => {
            const ComponentToRender = isGrade ? gradeComponent : listComponent
            return <ComponentToRender key={i} item={item} />
        })}
      </div>
    </section>
  )
}
