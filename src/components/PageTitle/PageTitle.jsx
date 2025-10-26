import { useEffect, useState } from 'react';
import style from './PageTitle.module.css';
import { SelectOnTableWhere } from '../../services/supabase/supabaseActions';

export function PageTitle (){
    
    const [name, setName] = useState('')
    useEffect(()=>{ LoadName() },[])
    const LoadName = async () => {
        const name = JSON.parse(localStorage.getItem('site_options'))
        if (name) {
            setName(name.site_name)
        }else {
            const data = await SelectOnTableWhere('storeTest_site_options', 'site_name', 'config_id', 1, true)
            if (data) setName(data.site_name)
        }
    }

    return <h1 className={style.titlePage}>{name}</h1>
}