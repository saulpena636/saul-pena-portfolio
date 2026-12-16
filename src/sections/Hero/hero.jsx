import { Canvas, useFrame, useThree } from "@react-three/fiber";
import styles from './Hero.module.css'
import React, { Suspense, useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from 'three';
import { useTranslation } from 'react-i18next';



function EscenaBlender({ url }) {
  const { scene, animations, cameras } = useGLTF(url);
  const { actions, names } = useAnimations(animations, scene);
  const set = useThree((state) => state.set);
  const size = useThree((state) => state.size);

  useEffect(() => {
    // 1. Configurar la cámara de Blender como cámara principal
    if (cameras && cameras.length > 0) {
      const blenderCam = cameras[0];
      blenderCam.aspect = size.width / size.height;
      blenderCam.updateProjectionMatrix();
      set({ camera: blenderCam });
    }

    // 2. Reproducir las animaciones exportadas de Blender
    if (names && names.length > 0) {
      names.forEach((name) => {
        const action = actions[name];
        if (action) {
          action.reset();
          action.setLoop(THREE.LoopOnce, 1); // Reproduce la animación 1 sola vez
          action.clampWhenFinished = true;   // Mantiene el modelo/cámara en el último frame
          action.play();
        }
      });
    }
  }, [cameras, size, set, actions, names]);

  return <primitive object={scene} />;
}

const Hero = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';
  const abrirPdf = () => {
    window.open(
      currentLang === "en" ? "/Saul_Pena_FullStack_Dev.pdf" : "/Saul_Pena_FullStack_Dev(Esp).pdf",
      "_blank",
      "noopener,noreferrer"
    );

  };
  
  return (
    <section id='hero' className={styles.intro}>
      <article className={styles.nameAndStack}>
        <address className={styles.ubi}>
          <i className="fa-solid fa-location-dot"></i>
          <p>{t('hero.location')}</p>
        </address>
        <header className={styles.titulo}>
          <h1>Saul David Peña Martinez</h1>
          <h3>{t('hero.subtitle')}</h3>
        </header>
        <p>{t('hero.description')}</p>

        <div className={styles.botones}>
          <a href="#stack" className={styles.stackBtn}>
            {t('hero.explore')}
          </a>
          <a href="#projects" className={styles.projectBtn}>
            {t('hero.projects')}
          </a>
          <button className={styles.projectBtn} onClick={abrirPdf}>
            <i className="fa-solid fa-download"></i>
            {t('hero.cv')}
          </button>
        </div>

        <div className={styles.resumenLogros}>
          <div>
            <h3>7+</h3>
            <p className={styles.pLogros}>
              {t('hero.footerProjects')}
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
              {t('hero.footerLanguage')}
            </p>
          </div>
        </div>
      </article>
      <figure className={styles.tdPicture}>
        <Canvas
          resize={{ scroll: false, debounce: { scroll: 50, resize: 50 } }}
          shadows
        >
          <ambientLight intensity={0.3} />

          <directionalLight
            position={[3, 6, 4]}
            intensity={2}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />

          <Suspense fallback={null}>
            {/* Cambia la ruta por la ubicación de tu archivo .glb */}
            <EscenaBlender url="/models/celular1.glb" />
          </Suspense>
        </Canvas>
      </figure>
    </section>
  )
}

export default Hero;