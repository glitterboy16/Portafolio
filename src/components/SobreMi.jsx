import { useRef, useState } from 'react';
import Cabecera from './Cabecera';
import IconoTecnologia from './IconoTecnologia';
import CarruselTecnologias from './CarruselTecnologias';
import Marca from './Marca';
import { PERFIL } from '../data/perfil';
import { HABILIDADES } from '../data/tecnologias';
import { useRevelar } from '../hooks';
import { useIdioma } from '../idioma';

/** Dato suelto en una celda de la rejilla, con su rótulo encima. */
function Dato({ rotulo, children }) {
  return (
    <div className="bg-vidrio px-4 py-5">
      <p className="marbete mb-1.5">{rotulo}</p>
      <div className="break-words text-sm">{children}</div>
    </div>
  );
}

/**
 * Servicios. En escritorio, rejilla de dos columnas. En el móvil, la rejilla
 * de ocho tarjetas medía más de una pantalla y empujaba los proyectos hasta
 * muy abajo, así que las mismas tarjetas, con el mismo texto, pasan a una
 * tira que se recorre con el dedo: asoma la siguiente para que se entienda
 * que hay más, y debajo se marca por cuál vas.
 */
function ListaServicios() {
  const { t } = useIdioma();
  const tira = useRef(null);
  const [actual, setActual] = useState(0);
  const total = PERFIL.servicios.length;

  const alDesplazar = () => {
    const el = tira.current;
    const tarjeta = el?.firstElementChild;
    if (!tarjeta) return;
    const paso = tarjeta.getBoundingClientRect().width + 4; // ancho + gap-1
    const fin = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setActual(fin ? total - 1 : Math.round(el.scrollLeft / paso));
  };

  return (
    <div className="mt-[clamp(2rem,4vw,3rem)]">
      <p className="marbete mb-3 sm:hidden">{t({ es: 'Lo que hago', en: 'What I do' })}</p>

      <ul
        ref={tira}
        onScroll={alDesplazar}
        aria-label={t({ es: 'Servicios', en: 'Services' })}
        className="-mx-[clamp(0.875rem,2.5vw,2.5rem)] flex snap-x snap-mandatory scroll-px-[clamp(0.875rem,2.5vw,2.5rem)] gap-1 overflow-x-auto overscroll-x-contain px-[clamp(0.875rem,2.5vw,2.5rem)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0"
      >
        {PERFIL.servicios.map(({ titulo, descripcion }, i) => (
          <li
            key={i}
            className={`w-[84%] shrink-0 snap-start bg-vidrio p-5 sm:w-auto ${i === total - 1 && total % 2 !== 0 ? 'sm:col-span-2' : ''}`}
          >
            <h3 className="mb-1 font-medium tracking-[-0.01em]">{t(titulo)}</h3>
            <p className="text-sm text-texto-2">{t(descripcion)}</p>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="mb-8 mt-3 flex items-center gap-3 sm:hidden">
        <div className="flex flex-1 gap-1">
          {PERFIL.servicios.map((_, i) => (
            <span
              key={i}
              className={`h-0.5 flex-1 transition-colors duration-300 ease-suave ${i === actual ? 'bg-texto' : 'bg-borde-fuerte'}`}
            />
          ))}
        </div>
        <span className="marbete tabular-nums before:content-none">
          {String(actual + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}

export default function SobreMi() {
  const bloque = useRevelar();
  const rejilla = useRevelar({ retraso: 0.1 });
  const { t } = useIdioma();

  return (
    <section id="sobre-mi" className="scroll-mt-24 py-[clamp(3rem,6vw,5rem)]">
      <Cabecera
        sobretitulo={t({ es: 'Sobre mí', en: 'About me' })}
        titulo={t({ es: 'Desarrollador freelance.', en: 'Freelance developer.' })}
      />

      <div ref={bloque} data-revelar className="grid gap-[clamp(1.5rem,4vw,3rem)] lg:grid-cols-[minmax(0,1fr)_20rem]">
        {/* min-w-0: sin él, la tira de servicios del móvil ensancha la columna
            hasta el ancho de las ocho tarjetas juntas y la página desborda */}
        <div className="min-w-0">
          <div className="max-w-[58ch] text-[clamp(1rem,1.8vw,1.15rem)] text-texto-2">
            {PERFIL.presentacion.map((parrafo, i) => (
              <p key={i} className={i > 0 ? 'mt-4' : undefined}>
                {t(parrafo)}
              </p>
            ))}
          </div>

          <ListaServicios />

          {[...PERFIL.experiencia, ...PERFIL.educacion].map(({ titulo, fecha, descripcion, href }, i) => (
            <div key={i} className="mt-1 bg-vidrio p-5">
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-medium tracking-[-0.01em]">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 transition-colors duration-200 ease-suave hover:text-acento hover:underline"
                    >
                      {t(titulo)}
                    </a>
                  ) : (
                    t(titulo)
                  )}
                </h3>
                <span className="marbete">{t(fecha)}</span>
              </div>
              <p className="max-w-[58ch] text-sm text-texto-2">{t(descripcion)}</p>
            </div>
          ))}
        </div>

        {/* Ficha de contacto: la marca arriba, donde iba el retrato, y los datos en celdas */}
        <aside className="grid gap-1 self-start">
          <div className="grid place-items-center gap-4 border border-borde-fuerte bg-vidrio px-6 py-[clamp(2.5rem,6vw,4rem)] text-center">
            <Marca forma="consola" tamano="clamp(1.6rem,5vw,2.1rem)" />
            <p className="marbete">{t(PERFIL.cargo)}</p>
          </div>

          {PERFIL.contacto.map(({ etiqueta, valor, href }, i) => (
            <Dato key={i} rotulo={t(etiqueta)}>
              {href ? (
                <a href={href} className="transition-colors duration-200 ease-suave hover:text-acento">
                  {t(valor)}
                </a>
              ) : (
                t(valor)
              )}
            </Dato>
          ))}
        </aside>
      </div>

      <div ref={rejilla} data-revelar className="mt-[clamp(2.5rem,5vw,4rem)]">
        <p className="marbete mb-3">{t({ es: 'Con lo que trabajo', en: 'What I work with' })}</p>

        {/* En pantallas estrechas la rejilla alargaba muchísimo la página, así
            que el mismo contenido desfila en una sola tira. */}
        <div className="sm:hidden">
          <CarruselTecnologias claves={HABILIDADES} />
        </div>

        {/* Columnas fijas que dividen a las 20 tecnologías (4, 5 y 10) para
            que ninguna fila quede a medias. Si cambia el número, revisarlas. */}
        <ul className="hidden grid-cols-4 gap-1 sm:grid md:grid-cols-5 xl:grid-cols-10">
          {HABILIDADES.map((clave) => (
            <li key={clave}>
              <IconoTecnologia clave={clave} tamano={38} conEtiqueta celda />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
