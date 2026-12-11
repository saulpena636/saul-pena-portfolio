import styles from './Experience.module.css'

const Experience = () => {
    return (
        <section id='experience' className={styles.experience}>
            <div className={styles.titulos}>
                <p className={styles.subtitle}>BACKGROUND</p>
                <h2 style={{"color": "#FDEDF1"}}>Experience, Education & Recognition</h2>
            </div>
            <div className={styles.container}>
                <div className={styles.containerExperience}>
                    <div className={styles.contExpericence}>
                        <div className={styles.header}>
                            <h4>Software Developer Intern</h4>
                            <p className={styles.subtitle}>Sep 2025 - Mar 2026</p>
                        </div>
                        <p className={styles.subtext}>UsaLab Laboratorio de Usabilidad · Huajuapan de León, MX</p>
                        <p style={{"fontSize": "15px", "lineHeight": "24px"}}>Engineered a QR-based event attendance system in PHP/MySQL, deployed
                            the UsaLab website in Laravel, and led UI accessibility reviews with designers.</p>
                    </div>
                    <div className={styles.contExpericence}>
                        <div className={styles.header}>
                            <h4>La Salle Code Challenge - 3rd Place</h4>
                            <p className={styles.subtitle}>May 2025</p>
                        </div>
                        <p className={styles.subtext}>Universidad La Salle Oaxaca</p>
                        <p style={{"fontSize": "15px", "lineHeight": "24px"}}>Collaborated in a 5-person team to build a vehicle license plate recognition
                            application under hackathon constraints.</p>
                    </div>
                </div>
                <div className={styles.containerExperience}>
                    <div className={styles.contExpericence}>
                        <div className={styles.header}>
                            <h4>B.S. in Computer Engineering</h4>
                            <p className={styles.subtitle}>Oct 2021 - May 2026</p>
                        </div>
                        <p className={styles.subtext}>{"Universidad Tecnológica de la Mixteca (UTM)"}</p>
                        <div className={styles.containerONE}>
                             <div className={styles.header}>
                                <h4>{"Oracle Next Education (ONE) - Frontend"}</h4>
                                <p className={styles.subtitle}>2023</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.contCertifications}>
                        <h4>Certifications</h4>
                        <div className={styles.certifications}>
                            <p className={styles.certification}>Scrum SFPC</p>
                            <p className={styles.certification}>Google Cloud Foundations</p>
                            <p className={styles.certification}>FastAPI with Python</p>
                            <p className={styles.certification}>IBM Cybersecurity</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Experience;