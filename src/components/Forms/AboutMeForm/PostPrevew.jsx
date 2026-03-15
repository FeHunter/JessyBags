import style from './PostPrevew.module.css'

export function PostPrevew ({ content, onRemove, onEdit }) {
    return (
        <div className={style.container} >
            {content.files &&
                <img
                    src={content.files.length > 0 && typeof(content.files[0]) === 'string' ? content.files[0] : URL.createObjectURL(content?.files[0]) }
                    alt="preview"
                    className={style.imgPreview}
                />
            }
            <div className={style.text}>
                <p style={{ fontWeight: 'bold' }}> {content.title} </p>
                <p style={{ whiteSpace: 'pre-line' }} > {content.text} </p>
            </div>
            <div className={style.buttons}>
                <button className={style.btn} type="button" title={`Apagar Post: ${content.title}`} onClick={onRemove} > Apagar </button>
                <button className={style.btn} type="button" title={`Editar Post: ${content.title}`} onClick={onEdit} > Editar </button>
            </div>
        </div> 
    )
}