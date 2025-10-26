import { Button } from '../../../default/buttons/Buttons'
import style from './Banner10Off.module.css'

export function Banner10Off (){
    return (
        <div className={style.container}>
            <p className={style.title}>10% Off na primeira compra</p>
            {/* <Button label={"Cadastra se"} width="50%" /> */}
        </div>
    )
}