import styles from './StackCard.module.css'

function StackCard({title, icon, content, porcentaje, indice, seleccion}){
    return(
        <article className={indice === seleccion ?styles.stackCardActive : styles.stackCard}>
            <header className={styles.icons}>
                <i className={icon}></i>
                <p className={styles.porcentaje}>{porcentaje}%</p>
            </header>
            <section className={styles.containerContent}>
                <h5>{title}</h5>
                <p className={styles.content}>{content}</p>
            </section>
        </article>
    )
}

export default StackCard;