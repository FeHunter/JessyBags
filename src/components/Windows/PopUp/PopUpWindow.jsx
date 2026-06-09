import { useEffect, useState } from 'react'
import style from './PopUpWindow.module.css'

export function PopUpWindow ({title, toggle, onClose, customStyle, children}){

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    useEffect(()=>{

        const handleMouseMove = event => {
            setMousePosition({
                x: event.clientX,
                y: event.clientY
            })
        }

        window.addEventListener('mousemove', handleMouseMove)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
        }

    }, [])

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

                <span
                    className={style.cursorClosePointer}
                    style={{
                        position: 'fixed',
                        left: `${mousePosition.x - 15}px`,
                        top: `${mousePosition.y - 15}px`
                    }}
                >
                    X
                </span>

            </main>
        }
    </>)
}