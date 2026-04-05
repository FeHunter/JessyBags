import { ButtonToConfirm } from '../../Buttons/Buttons'
import { FormSection } from '../FormSection'
import style from './TermFormCard.module.css'

export function TermFormCard ({ term, handleEdit, handleRemove}) {
    return (
        <FormSection
            startHidden={true}
            label={term?.title}
            children={
                <section>
                    <div className={style.header} >
                        <ButtonToConfirm
                            icon={'Editar'}
                            title={`Editar termo ${term?.title}`}
                            onClick={handleEdit}
                            type={'button'}
                        />
                        <ButtonToConfirm
                            icon={'Apagar Termo'}
                            title={`Remover termo ${term?.title}`}
                            onClick={handleRemove}
                            type={'button'}
                        />
                    </div>
                    <article className={style.body} >
                        <h2 style={{ textIndent: '10px', textAlign: 'center', fontSize: '1.2em' }} >  {term?.title} </h2>
                        <p style={{ whiteSpace: 'pre-line', textAlign: 'justify' }} > {term?.text} </p>
                    </article>
                </section>
            }
        />
    )
}