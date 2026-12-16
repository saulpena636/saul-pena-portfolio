import { useState } from 'react';
import { experienceList } from '../../data/experienceList';
import styles from './Projects.module.css'
import { useTranslation } from 'react-i18next';

const Projects = () => {
    const { t, i18n } = useTranslation();
    const [selected, setSelected] = useState(0)

    const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';
    const projectSelected = experienceList[currentLang][selected];

    return (
        <section id='projects' className={styles.projects}>
            <header className={styles.titulo}>
                <p className={styles.subtitle}>{t('projects.header')}</p>
                <h2 style={{ "color": "#FDEDF1" }}>{t('projects.title')}</h2>
            </header>
            <section className={styles.container}>
                <nav className={styles.options}>
                    {
                        experienceList[currentLang].map((lista, index) => (
                            <article key={index} className={selected === index ? styles.optionActive : styles.option} onClick={() => setSelected(index)}>
                                <header className={styles.titulos}>
                                    <h5>{lista.title}</h5>
                                    <i className="fa-solid fa-arrow-right"></i>
                                </header>
                                <p className={styles.contentTitle}>{lista.contentTitle}</p>
                            </article>
                        ))
                    }
                </nav>
                <article className={styles.articleProject}>
                    <section className={styles.articleContent}>
                        <header className={styles.articleTitles}>
                            <p className={styles.articleHeader}>{projectSelected.header}</p>
                            <h3 style={{ color: "#FDEDF1" }}>{projectSelected.contentTitle}</h3>
                        </header>
                        <p>{projectSelected.Content}</p>
                        <section className={styles.articleFocus}>
                            <section className={styles.focus}>
                                <p className={styles.focusTitle}>{t('projects.focus')}</p>
                                <p className={styles.focusContent}>{projectSelected.focus}</p>
                            </section>
                            <section className={styles.focus}>
                                <p className={styles.focusTitle}>{t('projects.impact')}</p>
                                <p className={styles.focusContent}>{projectSelected.outcome}</p>
                            </section>
                        </section>
                        <div className={styles.tools}>
                            {
                                projectSelected.tools.map((tool) => (
                                    <span className={styles.tool}>{tool}</span>
                                ))
                            }
                        </div>
                    </section>
                </article>
            </section>
        </section>
    );
}

export default Projects;