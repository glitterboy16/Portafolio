import { startTransition, useEffect, useMemo, useState } from 'react';
import Aurora from './components/Aurora';
import Navegacion from './components/Navegacion';
import Portada from './components/Portada';
import Brecha from './components/Brecha';
import SobreMi from './components/SobreMi';
import Proyectos from './components/Proyectos';
import Servicios from './components/Servicios';
import Pie from './components/Pie';
import { useTema, useScrollSuave, useSeccionVisible } from './hooks';

const SECCIONES = [
  { id: 'sobre-mi', etiqueta: { es: 'Sobre mí', en: 'About' } },
  { id: 'proyectos', etiqueta: { es: 'Proyectos', en: 'Work' } },
  { id: 'precios', etiqueta: { es: 'Precios', en: 'Pricing' } },
];

/**
 * La primera pantalla se pinta sola y el resto de la página se monta justo
 * después. Montarlo todo de golpe obligaba a construir y medir cientos de
 * elementos que nadie ve al entrar, y en un móvil la portada tardaba casi un
 * segundo más en aparecer. El rAF espera al cuadro de la portada; el
 * setTimeout, a que ese cuadro se haya pintado.
 */
function useTrasPrimerPintado() {
  const [listo, setListo] = useState(false);

  useEffect(() => {
    let espera = 0;
    const cuadro = requestAnimationFrame(() => {
      espera = setTimeout(() => startTransition(() => setListo(true)), 0);
    });
    return () => {
      cancelAnimationFrame(cuadro);
      clearTimeout(espera);
    };
  }, []);

  return listo;
}

export default function App() {
  const { tema, alternar } = useTema();
  const { irA, parar } = useScrollSuave();
  const ids = useMemo(() => SECCIONES.map((s) => s.id), []);
  const resto = useTrasPrimerPintado();
  const activa = useSeccionVisible(ids, resto);

  return (
    <>
      <Aurora />

      <Navegacion
        secciones={SECCIONES}
        activa={activa}
        onIr={irA}
        tema={tema}
        alternar={alternar}
        onBloquear={parar}
      />

      <main>
        <Portada onIr={irA} />

        {resto ? (
          <>
            <Brecha />

            {/* En el móvil los proyectos van primero, justo después de la
                portada: es lo que más vende y antes quedaba a cuatro pantallas
                de distancia. En el orden del documento (y en escritorio)
                sigue Sobre mí delante. */}
            <div className="mx-auto w-full max-w-[1240px] px-[clamp(0.875rem,2.5vw,2.5rem)] max-sm:flex max-sm:flex-col max-sm:[&>#proyectos]:order-first">
              <SobreMi />
              <Proyectos />
              <Servicios />
            </div>
          </>
        ) : (
          // Reserva sitio para que la barra de desplazamiento ya esté y la
          // portada no se mueva de lado cuando llegue el resto
          <div aria-hidden="true" className="h-dvh" />
        )}
      </main>

      {resto && <Pie onIr={irA} secciones={SECCIONES} />}
    </>
  );
}
