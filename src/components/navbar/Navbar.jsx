import styles from './Navbar.module.css'
import { useTranslation } from 'react-i18next';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    
    const isSpanish = i18n.language?.startsWith('es');

    const toggleLanguage = () => {
        const newLanguage = isSpanish ? 'en' : 'es';
        i18n.changeLanguage(newLanguage);
    };

    return (
        <nav className={styles.nav}>
            <div className={styles.profile}>
                <span className={styles.avatar}>SP</span>
                <p className={styles.name}>Saul Peña</p>
            </div>
            <ul className={styles.options}>
                <li><a href='#hero' className={styles.option}>{t('navbar.intro')}</a></li>
                <li><a href='#stack' className={styles.option}>{t('navbar.stack')}</a></li>
                <li><a href='#projects' className={styles.option}>{t('navbar.projects')}</a></li>
                <li><a href='#experience' className={styles.option}>{t('navbar.experience')}</a></li>
                <li><a href='#contact' className={styles.option}>{t('navbar.contact')}</a></li>
            </ul>
            <button className={styles.langBtn} onClick={toggleLanguage}>
                <i className="fa-solid fa-language"></i>
                <span>{isSpanish ? 'ENGLISH' : 'ESPAÑOL'}</span>
            </button>
        </nav>
    );
};

export default Navbar;