import styles from './Navbar.module.css'

const Navbar  = () => {
    return (
        <nav className={styles.nav}>
            <div className={styles.profile}>
                <div className={styles.avatar}>SP</div>
                <p className={styles.name}>Saul Peña</p>
            </div>
            <ul className={styles.options}>
                <li><a href='#hero' className={styles.option}>Intro</a></li>
                <li><a href='#stack' className={styles.option}>Stack</a></li>
                <li><a href='#projects' className={styles.option}>Projects</a></li>
                <li><a href='#experience' className={styles.option}>Experience</a></li>
                <li><a href='#contact' className={styles.option}>Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar;