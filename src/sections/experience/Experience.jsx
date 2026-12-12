import styles from './Experience.module.css'

const Experience = () => {
    return (
        <section id='experience' className={styles.experience}>
            <header className={styles.titulos}>
                <p className={styles.subtitle}>BACKGROUND</p>
                <h2 style={{"color": "#FDEDF1"}}>Experience, Education & Recognition</h2>
            </header>
            <section className={styles.container}>
                <section className={styles.containerExperience}>
                    <article className={styles.contExpericence}>
                        <header className={styles.header}>
                            <h4>Software Developer Intern</h4>
                            <p className={styles.subtitle}>Sep 2025 - Mar 2026</p>
                        </header>
                        <p className={styles.subtext}>UsaLab Laboratorio de Usabilidad · Huajuapan de León, MX</p>
                        <p style={{"fontSize": "15px", "lineHeight": "24px"}}>Engineered a QR-based event attendance system in PHP/MySQL, deployed
                            the UsaLab website in Laravel, and led UI accessibility reviews with designers.</p>
                    </article>
                    <article className={styles.contExpericence}>
                        <header className={styles.header}>
                            <h4>La Salle Code Challenge - 3rd Place</h4>
                            <p className={styles.subtitle}>May 2025</p>
                        </header>
                        <p className={styles.subtext}>Universidad La Salle Oaxaca</p>
                        <p style={{"fontSize": "15px", "lineHeight": "24px"}}>Collaborated in a 5-person team to build a vehicle license plate recognition
                            application under hackathon constraints.</p>
                    </article>
                </section>
                <section className={styles.containerExperience}>
                    <article className={styles.contExpericence}>
                        <header className={styles.header}>
                            <h4>B.S. in Computer Engineering</h4>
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
                        <h4>Certifications</h4>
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