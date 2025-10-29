import style from './PopUpWindow.module.css'

export function PopUpWindow ({toggle, children}){
    return (<>
        {toggle &&
            <main className={style.mainContainer}>
                <div className={style.toClose}></div>
                <section className={style.container}>
                    {children}
                </section>
            </main>
        }
    </>)
}