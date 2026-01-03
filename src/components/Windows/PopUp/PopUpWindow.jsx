import style from './PopUpWindow.module.css'

export function PopUpWindow ({toggle, onClose, customStyle, children}){
    return (<>
        {toggle &&
            <main className={style.mainContainer}>
                <div className={style.toClose} onClick={onClose} title='Voltar'></div>
                <section className={`${customStyle} ${style.container}`}>
                    <button onClick={onClose} className={style.closeBtn}><i class="fa-regular fa-circle-xmark"></i></button>
                    {children}
                </section>
            </main>
        }
    </>)
}