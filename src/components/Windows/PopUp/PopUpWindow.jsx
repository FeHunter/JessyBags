import style from './PopUpWindow.module.css'

export function PopUpWindow ({title, toggle, onClose, customStyle, children}){
    return (<>
        {toggle &&
            <main className={style.mainContainer}>
                <div className={style.toClose} onClick={onClose} title='Voltar'></div>
                <section className={`${customStyle} ${style.container}`}>
                    <div className={style.header}>
                        <h2 className={style.title}>{title}</h2>
                        <button onClick={onClose} className={style.closeBtn}><i class="fa-regular fa-circle-xmark"></i></button>
                    </div>
                    <div className={style.body}>{children}</div>
                </section>
            </main>
        }
    </>)
}