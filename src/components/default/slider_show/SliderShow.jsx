import { useState } from 'react'
import style from './SliderShow.module.css'

export function SliderShow ({label, itens}){

    const [slider, setSlider] = useState(itens)
    const [sliderIndex, setSliderIndex] = useState(0)
    const [animation, setAnimation] = useState('')

    // change slider
    const left = () => {
        if (sliderIndex > 0 ){
            setSliderIndex(i => i -= 1)
        }else {
            setSliderIndex(slider.length - 1)
        }
        // animation
        setAnimation(style.itensContainerAnimationLeft)
        setTimeout(() => {
            setAnimation('')
        }, 500);
    }
    const right = () => {
        if (sliderIndex < slider.length-1 ){
            setSliderIndex(i => i += 1)
        }else {
            setSliderIndex(0)
        }
        // animation
        setAnimation(style.itensContainerAnimationRight)
        setTimeout(() => {
            setAnimation('')
        }, 500);
    }

    return (
        <section className={style.container}>
            <p className={style.label}>{label}</p>
            <div className={style.sliderContainer}>
                <span className={style.buttonLeft} onClick={left}> <i class="fa-solid fa-chevron-left"></i> </span>
                <div className={`${style.itensContainer} ${animation}`}>
                    { slider && slider[sliderIndex]}
                </div>
                <span className={style.buttonRight} onClick={right}> <i class="fa-solid fa-chevron-right"></i> </span>
            </div>
        </section>
    )
}