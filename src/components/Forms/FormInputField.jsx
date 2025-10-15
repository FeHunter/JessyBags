import style from './FormInputField.module.css'
import { Field } from "formik";

export function FormInputField (props) {
    return <Field className={style.input} {...props} />
}