import { ContentBox } from './ContentBox'
import style from './ExploreProductsHeader.module.css'
import { useEffect, useState } from "react"

export function ExploreProductsHeader ({ open = false }){

    const [canPress, setCanPress] = useState(false)
    const [styleStatus, setStyleStatus] = useState(null)

    useEffect(()=>{
        setTimeout(() => {
            setCanPress(true)
        }, 500);
    },[])
    useEffect(()=>{
        if (canPress){
            setStyleStatus(open ? style.open : style.close)
        }
    },[open])


    const mock_data = [
        {
            label: 'Produtos',
            options: ['óculos', 'camisas', 'croppeds', 'saias', 'calças', 'blusas', 'tenis', 'sapatilhas']
        },
        {
            label: 'Marcas',
            options: ['Oakley', 'Nike', 'All-Stars', 'C&A']
        },
        {
            label: 'Marcas',
            options: ['Oakley', 'Nike', 'All-Stars', 'C&A']
        },
        {
            label: 'Marcas',
            options: ['Oakley', 'Nike', 'All-Stars', 'C&A']
        },
        {
            label: 'Produtos',
            options: ['óculos', 'camisas', 'croppeds', 'saias', 'calças', 'blusas', 'tenis', 'sapatilhas']
        }
    ]

    return (
        <section className={`${style.container} ${ styleStatus }`}  >
            <div className={style.contentList} >
                { mock_data.map((item, i) => {
                    return <ContentBox label={item.label} options={item.options} key={`box_${item.label}_${i}`} />
                }) }
            </div>
        </section>
    )
}

