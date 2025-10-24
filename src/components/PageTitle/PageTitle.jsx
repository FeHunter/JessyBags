import { useEffect, useState } from 'react';
import style from './PageTitle.module.css';

export function PageTitle (){
    
    const [name, setName] = useState('')
    useEffect(()=>{ LoadName() },[])
    const LoadName = () => {
        const name = JSON.parse(localStorage.getItem('site_options'))
        if (name) setName(name.site_name)
    }

    return <h1 className={style.titlePage}>{name}</h1>
}