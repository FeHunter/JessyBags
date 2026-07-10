import { Link } from "react-router-dom";
import style from "./Buttons.module.css";
import { Field } from "formik";

export function ButtonToBuy ({label, onClick, customStyle}){
    return <button className={customStyle && customStyle || style.buttonToBuy} onClick={onClick}>{label}</button>
}

export function ButtonToDelete ({onClick, lable, title}){
    return <button className={style.buttonToDelete}type="button"  onClick={onClick} title={title} > <i class="fa-solid fa-trash"></i> {lable && lable} </button>
}

export function ButtonToConfirm ({icon, type, title, onClick}){
    return <button className={style.buttonToConfirm} type={type} title={title} onClick={onClick}>{icon}</button>
}

export function ButtonToFooter ({label, navegateTo}){
    return <Link className={style.buttonToFooter} to={navegateTo}><p>{label}</p></Link>
}

export function ButtonListChange ({label, onClick}){
    return <button className={style.buttonListChange} onClick={onClick}>{label}</button>
}

export function ButtonAdmHeader ({label, onClick}){
    return <button className={style.buttonAdmHeader} onClick={onClick} >{label}</button>
}

export function ButtonFormValidation ({isValid, label, onClick}){
    return <button className={style.ButtonFormValidation} type="submit">{
        !isValid
        ? <><i class="fa-regular fa-circle-xmark"></i> <p>{label ? label : 'Validar Dados'}</p></>
        : <i class="fa-regular fa-circle-check"></i>
    }</button>
}

export function ButtonWebLink ({label, icon, link, onClick}){
    return <a className={style.buttonWebLink} onClick={onClick} href={link} target="_blank">{icon}{label}</a>
}

export function ButtonText ({label, icon, onClick}){
    return <button className={style.buttonText} onClick={onClick}>{icon}{label}</button>
}

export function FieldNumber ({onClick, onChange, value, min, placeholder}){
    return <input className={style.FieldNumber}
        type="number" value={value} min={min} placeholder={placeholder} onClick={onClick} onChange={onChange}  />
}

export function ButtonTitle ({onClick, title, label, icon}) {
    return <button className={style.buttonTitle} title={title} onClick={onClick} > {label} {icon} </button>
}