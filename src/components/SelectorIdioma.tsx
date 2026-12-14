import { DICS, IDIOMAS } from '../i18n';
import { cambiarAjustes, useEstado } from '../lib/store';

export function SelectorIdioma() {
  const e = useEstado();
  return (
    <div className="segmento" role="radiogroup">
      {IDIOMAS.map((i) => (
        <button key={i} type="button" role="radio" aria-checked={e.ajustes.idioma === i} aria-pressed={e.ajustes.idioma === i} onClick={() => cambiarAjustes({ idioma: i })} lang={i}>
          {DICS[i].nombreIdioma}
        </button>
      ))}
    </div>
  );
}
