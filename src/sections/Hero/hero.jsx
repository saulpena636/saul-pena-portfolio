import styles from './Hero.module.css'

const Hero = () => {
  return (
    <section id='hero' className={styles.intro}>
      <div className={styles.nameAndStack}>
        <div className={styles.ubi}>
          <i className="fa-solid fa-location-dot"></i>
          <p>Huajuapan de León, MX · Open to CDMX</p>
        </div>
        <div className={styles.titulo}>
          <h1>Saul David Peña Martinez</h1>
          <h3>Full-Stack Developer - Frontend Craft</h3>
        </div>
        <p>Computer Engineering graduate (May 2026) building responsive, user-
          centered web applications with React, Angular, TypeScript, and
          Node.js. Bilingual in Spanish and English.</p>

        <div className={styles.botones}>
          <button className={styles.stackBtn}>
            Explore Tech Stack
          </button>
          <button className={styles.projectBtn}>
            View Projects
          </button>
        </div>

        <div className={styles.resumenLogros}>
          <div>
            <h3>7+</h3>
            <p className={styles.pLogros}>
              Shipped Projects
            </p>
          </div>
          <div>
            <h3>3rd</h3>
            <p className={styles.pLogros}>
              La Salle Code
            </p>
          </div>
          <div>
            <h3>ES / EN</h3>
            <p className={styles.pLogros}>
              Native & B2
            </p>
          </div>
        </div>
      </div>
      <div className={styles.tdPicture}>

      </div>
    </section>
  )
}

export default Hero;