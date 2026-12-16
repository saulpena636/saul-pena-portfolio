import styles from './Contact.module.css'
import { useTranslation } from 'react-i18next';

const Contact = () => {
    const { t } = useTranslation();
    return (
        <section id='contact' className={styles.contact}>
            <article className={styles.tarjetaContacto}>
                <header className={styles.titulo}>
                    <p className={styles.subtitle}>{t('contact.header')}</p>
                    <h2 style={{ "color": "#FDEDF1" }}>{t('contact.title')}</h2>
                    <p style={{"color": "#FFD9DF"}}>{t('contact.description')}</p>
                </header>
                <address className={styles.informacionContacto}>
                    <a href='mailto:suoerpenniya@gmail.com' className={styles.telefonoEmail}>
                        <div className={styles.iconosInformacion}>
                            <i className="fa-solid fa-envelope"></i>
                            <p>{"suoerpenniya@gmail.com"}</p>
                        </div>
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href='tel:+529531440874' className={styles.telefonoEmail}>
                        <div className={styles.iconosInformacion}>
                            <i className="fa-solid fa-phone"></i>
                            <p>{"+52 953 144 0874"}</p>
                        </div>
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href='https://github.com/saulpena636' target="_blank" rel="noopener noreferrer" className={styles.telefonoEmail}>
                        <div className={styles.iconosInformacion}>
                            <i className="fa-brands fa-github"></i>
                            <p>{"GitHub"}</p>
                        </div>
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href='https://www.linkedin.com/in/saul-david-pena-martinez/' target="_blank" rel="noopener noreferrer" className={styles.telefonoEmail}>
                        <div className={styles.iconosInformacion}>
                            <i className="fa-brands fa-linkedin"></i>
                            <p>{"LinkedIn"}</p>
                        </div>
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </address>
            </article>
            <footer className={styles.footer}>
                <p>© 2026 Saul David Peña Martinez · Portfolio</p>
                <a href="#hero" className={styles.fButton}>
                    <i class="fa-solid fa-arrow-up"></i>
                    Back to Top
                </a>
            </footer>
        </section>
    );
}

export default Contact;