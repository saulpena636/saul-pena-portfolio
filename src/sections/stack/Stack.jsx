import styles from './Stack.module.css'
import { listStack } from '../../data/listStack'
import StackCard from '../../components/stackCard/StackCard'
import { useEffect, useState } from 'react';
import { contentStack } from '../../data/contentStack';
import { useTranslation } from 'react-i18next';


const Stack = () => {
    const { t } = useTranslation();
    const opciones = ["All Stack", "Frontend", "Backend & Data", "Mobile & Design"];
    const [botonC, setBotonC] = useState(opciones[0]);
    const [seleccionado, setSeleccionado] = useState(0)

    const actual = contentStack[seleccionado];


    return (
        <section id='stack' className={styles.stack}>
            <header className={styles.titles}>
                <div>
                    <h2>{t('stack.title')}</h2>
                </div>
                <nav className={styles.categorias}>
                    {
                        opciones.map((opcion) => (
                            <button key={opcion} className={botonC === opcion ? styles.botonCategoriaActive : styles.botonCategoria} onClick={() => setBotonC(opcion)}>{opcion}</button>
                        ))
                    }
                </nav>
            </header>
            <section className={styles.content}>
                <section className={styles.gridStack}>
                    {
                        botonC === opciones[0] ?
                        listStack.map((lista, index) => (
                            <article key={index} onClick={() => { setSeleccionado(index) }}>
                                <StackCard title={lista.id} icon={lista.icon} content={lista.content} porcentaje={lista.porcentaje} indice={index} seleccion={seleccionado} />
                            </article>
                        ))
                        :
                        listStack.filter((lista) => lista.category.includes(botonC)).map((lista, index) => (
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
                            <h3 style={{ color: "#FDEDF1" }}>{listStack[seleccionado].id}</h3>
                            <p className={styles.articleInfoP}>{actual.content}</p>
                        </section>
                        <>
                            <header className={styles.articleTitle}>
                                <p className={styles.articlePorcentajeP}>Applied Proficiency</p>
                                <p className={styles.articlePorcentajeP}>Production ready</p>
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
                            <p className={styles.articlePorcentajeP}>ECOSYSTEM & TOOLS</p>
                            <div className={styles.articleTols}>
                               {actual.tools.map((tool) => (
                                    <span className={styles.articleTool}>{tool}</span>
                               ))} 
                            </div>
                        </section>
                    </section>
                    <footer className={styles.articleFooter}>
                        <p className={styles.articleHeader}>{"Used in: " + actual.used}</p>
                        <a href="#projects">{"See work"}<i class="fa-solid fa-arrow-down"></i></a>
                    </footer>
                </article>
            </section>
        </section>
    )
}

export default Stack;