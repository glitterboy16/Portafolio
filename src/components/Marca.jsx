import Logotipo from './Logotipo';

/**
 * Marca Arcan Software: el logotipo ARCAN con su apellido. Para la empresa el
 * apellido es «Software»; en un producto, su nombre (ARCAN /passpay). Todo se
 * mide en alturas del logotipo para que la proporción aguante cualquier tamaño.
 *
 * - `linea`    ARCAN | Software, para barras y franjas.
 * - `apilado`  SOFTWARE debajo, repartido al ancho de ARCAN: cabeceras y documentos.
 * - `etiqueta` el apellido como sello lila en la esquina.
 * - `consola`  /software en letra de código, con cursor.
 *
 * Con `apellidoDesde` el apellido sólo aparece a partir de ese punto de corte;
 * por debajo queda ARCAN solo, que a tamaño de barra en el móvil no se leería.
 */
const DESDE = { sm: 'hidden sm:block', md: 'hidden md:block' };
const LETRA_MARCA = "'Archivo', system-ui, sans-serif";
const LETRA_CODIGO = "'Geist Mono', ui-monospace, Consolas, monospace";

export default function Marca({ forma = 'linea', apellido = 'Software', tamano = '1.25rem', apellidoDesde = '', className = '' }) {
  const mostrar = DESDE[apellidoDesde] ?? '';
  const h = (factor) => `calc(${tamano} * ${factor})`;
  const nombre = `Arcan ${apellido}`;

  if (forma === 'apilado') {
    const corto = [...apellido].length < 6;
    return (
      <span role="img" aria-label={nombre} className={`inline-grid ${className}`} style={{ gap: h(0.2) }}>
        <Logotipo tamano={tamano} />
        <span
          aria-hidden="true"
          className={`flex uppercase leading-none ${corto ? 'justify-center' : 'justify-between'}`}
          style={{ gap: corto ? '0.6em' : 0, paddingInline: h(0.04), fontFamily: LETRA_MARCA, fontWeight: 650, fontStretch: '125%', fontSize: h(0.3) }}
        >
          {[...apellido].map((letra, i) => (
            <span key={i}>{letra}</span>
          ))}
        </span>
      </span>
    );
  }

  if (forma === 'etiqueta') {
    return (
      <span role="img" aria-label={nombre} className={`relative inline-block ${className}`} style={{ paddingTop: h(0.58), paddingRight: h(0.18) }}>
        <Logotipo tamano={tamano} />
        <span
          aria-hidden="true"
          className={`absolute right-0 top-0 whitespace-nowrap bg-acento uppercase leading-none tracking-[0.1em] text-fondo ${mostrar}`}
          style={{ fontWeight: 650, fontSize: h(0.27), padding: `${h(0.1)} ${h(0.15)}` }}
        >
          {apellido}
        </span>
      </span>
    );
  }

  if (forma === 'consola') {
    return (
      <span role="img" aria-label={nombre} className={`inline-flex items-end ${className}`} style={{ gap: h(0.14) }}>
        <Logotipo tamano={tamano} />
        {/* El trazado deja 15/80 = 0.19h de aire bajo las letras: sin este relleno el texto cae por debajo de la base de ARCAN */}
        <span aria-hidden="true" className={`whitespace-nowrap leading-none text-acento ${mostrar}`} style={{ fontFamily: LETRA_CODIGO, fontWeight: 500, fontSize: h(0.42), paddingBottom: h(0.19) }}>
          /{apellido.toLowerCase()}
          <span className="cursor-parpadeo ml-[0.08em] inline-block h-[1em] w-[0.55em] bg-current align-[-0.14em]" />
        </span>
      </span>
    );
  }

  return (
    <span role="img" aria-label={nombre} className={`inline-flex items-center ${className}`} style={{ gap: h(0.32) }}>
      <Logotipo tamano={tamano} />
      <span aria-hidden="true" className={`w-[1.5px] bg-current opacity-35 ${mostrar}`} style={{ height: h(0.9) }} />
      <span
        aria-hidden="true"
        className={`whitespace-nowrap font-medium leading-none tracking-[-0.01em] opacity-75 ${mostrar}`}
        style={{ fontSize: h(0.6) }}
      >
        {apellido}
      </span>
    </span>
  );
}
