import styles from './StackCard.module.css'

function StackCard({title, icon, content, porcentaje, indice, seleccion}){
    return(
        <div className={indice === seleccion ?styles.stackCardActive : styles.stackCard}>
            <div className={styles.icons}>
                <i className={icon}></i>
                <p className={styles.porcentaje}>{porcentaje}%</p>
            </div>
            <div className={styles.containerContent}>
                <h5>{title}</h5>
                <p className={styles.content}>{content}</p>
            </div>
        </div>
    )
}

export default StackCard;