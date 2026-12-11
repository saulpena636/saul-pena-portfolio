import { useState } from 'react';
import { experienceList } from '../../data/experienceList';
import styles from './Projects.module.css'

const Projects = () => {
    const [selected, setSelected] = useState(0)
    const projectSelected = experienceList[selected];

    return (
        <section id='projects' className={styles.projects}>
            <div className={styles.titulo}>
                <p className={styles.subtitle}>SELECTED WORK</p>
                <h2 style={{ "color": "#FDEDF1" }}>Interactive systems & real-world shipping</h2>
            </div>
            <div className={styles.container}>
                <div className={styles.options}>
                    {
                        experienceList.map((lista, index) => (
                            <div key={index} className={selected === index ? styles.optionActive : styles.option} onClick={() => setSelected(index)}>
                                <div className={styles.titulos}>
                                    <h5>{lista.title}</h5>
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                                <p className={styles.contentTitle}>{lista.contentTitle}</p>
                            </div>
                        ))
                    }
                </div>
                <article className={styles.articleProject}>
                    <div className={styles.articleContent}>
                        <div className={styles.articleTitles}>
                            <p className={styles.articleHeader}>{projectSelected.header}</p>
                            <h3 style={{ color: "#FDEDF1" }}>{projectSelected.contentTitle}</h3>
                        </div>
                        <p>{projectSelected.Content}</p>
                        <div className={styles.articleFocus}>
                            <div className={styles.focus}>
                                <p className={styles.focusTitle}>FOCUS</p>
                                <p className={styles.focusContent}>{projectSelected.focus}</p>
                            </div>
                            <div className={styles.focus}>
                                <p className={styles.focusTitle}>OUTCOME</p>
                                <p className={styles.focusContent}>{projectSelected.outcome}</p>
                            </div>
                        </div>
                        <div className={styles.tools}>
                            {
                                projectSelected.tools.map((tool) => (
                                    <div className={styles.tool}>{tool}</div>
                                ))
                            }
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
}

export default Projects;