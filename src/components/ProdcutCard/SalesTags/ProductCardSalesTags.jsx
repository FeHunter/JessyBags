import style from './ProductCardSalesTags.module.css'

export function ProductCardSalesTags ({ salesTags = [], customStyle }) {
    return (
        <div className={`${style.container} ${customStyle}`} >
            { salesTags.length > 0 && salesTags.map((tag, i) => {
                return (
                    <div className={style.tagContainer} key={`sale_${i}_tag: ${tag.tag_name}`} >
                        <span className={style.icon}> <i class="fa-solid fa-tag"></i> </span>
                        <p className={style.tagText} key={`sales_tag_${tag.tag_name}_${i}`}> {`${tag.tag_name}`.toUpperCase()} </p>
                    </div>
                )
            })
            }
        </div>
    )
}