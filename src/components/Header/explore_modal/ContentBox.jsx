import style from './ContentBox.module.css'

export function ContentBox ({label = '', options = []}) {

    const ItemList = ({item}) => { return <button className={style.itemListBtn} >{item}</button> }

    return (
        <section className={style.container} >
            <h2 className={style.label} >{label}</h2>
            <div className={style.list} >
                { options.length > 0 && options.map((op, i) => {
                    return <ItemList item={op} key={`${label}_key_${i}`} />
                }) }
            </div>
        </section>
    )
}