import styles from './Experience.module.css'
import { useTranslation } from 'react-i18next';

const Experience = () => {
    const { t } = useTranslation();
    return (
        <section id='experience' className={styles.experience}>
            <header className={styles.titulos}>
                <p className={styles.subtitle}>{t('experience.header')}</p>
                <h2 style={{"color": "#FDEDF1"}}>{t('experience.title')}</h2>
            </header>
            <section className={styles.container}>
                <section className={styles.containerExperience}>
                    <article className={styles.contExpericence}>
                        <header className={styles.header}>
                            <h4>{t('experience.experienceTitle')}</h4>
                            <p className={styles.subtitle}>Sep 2025 - Mar 2026</p>
                        </header>
                        <p className={styles.subtext}>UsaLab Laboratorio de Usabilidad · Huajuapan de León, MX</p>
                        <p style={{"fontSize": "15px", "lineHeight": "24px"}}>{t('experience.experienceDescription')}</p>
                    </article>
                    <article className={styles.contExpericence}>
                        <header className={styles.header}>
                            <h4>{t('experience.hackathonTitle')}</h4>
                            <p className={styles.subtitle}>May 2025</p>
                        </header>
                        <p className={styles.subtext}>Universidad La Salle Oaxaca</p>
                        <p style={{"fontSize": "15px", "lineHeight": "24px"}}>{t('experience.hackathonDescription')}</p>
                    </article>
                </section>
                <section className={styles.containerExperience}>
                    <article className={styles.contExpericence}>
                        <header className={styles.header}>
                            <h4>{t('experience.educationTitle')}</h4>
                            <p className={styles.subtitle}>Oct 2021 - May 2026</p>
                        </header>
                        <p className={styles.subtext}>{"Universidad Tecnológica de la Mixteca (UTM)"}</p>
                        <section className={styles.containerONE}>
                             <header className={styles.header}>
                                <h4>{"Oracle Next Education (ONE) - Frontend"}</h4>
                                <p className={styles.subtitle}>2023</p>
                            </header>
                        </section>
                    </article>
                    <section className={styles.contCertifications}>
                        <h4>{t('experience.certificacionesTitle')}</h4>
                        <div className={styles.certifications}>
                            <p className={styles.certification}>Scrum SFPC</p>
                            <p className={styles.certification}>Google Cloud Foundations</p>
                            <p className={styles.certification}>FastAPI with Python</p>
                            <p className={styles.certification}>IBM Cybersecurity</p>
                        </div>
                    </section>
                </section>
            </section>
        </section>
    )
}

export default Experience;