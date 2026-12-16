import styles from './Stack.module.css'
import { listStack } from '../../data/listStack'
import StackCard from '../../components/stackCard/StackCard'
import { useEffect, useState } from 'react';
import { contentStack } from '../../data/contentStack';
import { useTranslation } from 'react-i18next';


const Stack = () => {
    const { t, i18n } = useTranslation();
    const opciones = [["All Stack", "Todo el Stack"], ["Frontend", "Frontend"], ["Backend & Data", "Backend y Datos"], ["Mobile & Design", "Movil y diseño"]];
    const [botonC, setBotonC] = useState(opciones[0][0]);
    const [seleccionado, setSeleccionado] = useState(0)


    const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';
    const actual = contentStack[currentLang][seleccionado];


    return (
        <section id='stack' className={styles.stack}>
            <header className={styles.titles}>
                <div>
                    <h2>{t('stack.title')}</h2>
                </div>
                <nav className={styles.categorias}>
                    {
                        opciones.map((opcion) => (
                            <button key={opcion[0]} className={botonC === opcion[0] ? styles.botonCategoriaActive : styles.botonCategoria} onClick={() => setBotonC(opcion[0])}>{currentLang === 'en' ? opcion[0] : opcion[1]}</button>
                        ))
                    }
                </nav>
            </header>
            <section className={styles.content}>
                <section className={styles.gridStack}>
                    {
                        botonC === opciones[0][0] ?
                            listStack[currentLang].map((lista, index) => (
                                <article key={index} onClick={() => { setSeleccionado(index) }}>
                                    <StackCard title={lista.id} icon={lista.icon} content={lista.content} porcentaje={lista.porcentaje} indice={index} seleccion={seleccionado} />
                                </article>
                            ))
                            :
                            listStack[currentLang].filter((lista) => lista.category.includes(botonC)).map((lista, index) => (
                                <article key={index} onClick={() => { setSeleccionado(index) }}>
                                    <StackCard title={lista.id} icon={lista.icon} content={lista.content} porcentaje={lista.porcentaje} indice={index} seleccion={seleccionado} />
                                </article>
                            ))
                    }
                </section>

                <article className={styles.articleStack}>
                    <section className={styles.articleContent}>
                        <header className={styles.articleTitle}>
                            <p className={styles.articleHeader}>{actual.header}</p>
                            <output className={styles.articlePorcentaje}>{`${actual.porcentaje}%`}</output>
                        </header>
                        <section className={styles.articleInfo}>
                            <h3 style={{ color: "#FDEDF1" }}>{listStack[currentLang][seleccionado].id}</h3>
                            <p className={styles.articleInfoP}>{actual.content}</p>
                        </section>
                        <>
                            <header className={styles.articleTitle}>
                                <p className={styles.articlePorcentajeP}>{t("stack.appliedProficiency")}</p>
                                <p className={styles.articlePorcentajeP}>{actual.appliedProficiency}</p>
                            </header>
                            <div style={{
                                width: "100%",
                                height: "8px",
                                backgroundColor: "#0C0709",
                                borderRadius: "999px",
                                border: "1px solid #3B2D2F",
                                overflow: "hidden",
                            }}>
                                <div style={{
                                    width: `${actual.porcentaje}%`,
                                    height: "100%",
                                    backgroundColor: "#E8B4B8",
                                    transition: "width 0.3s ease",
                                }}></div>
                            </div>
                        </>
                        <section className={styles.articleToolsContent}>
                            <p className={styles.articlePorcentajeP}>{t("stack.tools")}</p>
                            <div className={styles.articleTols}>
                                {actual.tools.map((tool) => (
                                    <span className={styles.articleTool}>{tool}</span>
                                ))}
                            </div>
                        </section>
                    </section>
                    <footer className={styles.articleFooter}>
                        <p className={styles.articleHeader}>{t("stack.used")} {actual.used}</p>
                        <a href="#projects">{t("stack.seeWork")}<i class="fa-solid fa-arrow-down"></i></a>
                    </footer>
                </article>
            </section>
        </section>
    )
}

export default Stack;