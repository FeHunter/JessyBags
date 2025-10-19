import style from './FormInputImage.module.css'

export function FormInputImage (props){
    return <input className={style.input} {...props} />
}