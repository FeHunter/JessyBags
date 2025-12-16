import style from './PopUpWindow.module.css'

export function PopUpWindow ({toggle, onClose, children}){
    return (<>
        {toggle &&
            <main className={style.mainContainer}>
                <div className={style.toClose} onClick={onClose} title='Voltar'></div>
                <section className={style.container}>
                    {children}
                </section>
            </main>
        }
    </>)
}