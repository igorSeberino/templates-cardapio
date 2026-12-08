import { IconeVoltar } from './icones';
import { useChapa41 } from './estado';

/** Barra de azulejo com a marca e o selo da mesa (DESIGN.md §11.2). */
export function BarraTopo({ titulo = false }: { titulo?: boolean }) {
  const { mesa } = useChapa41();
  return (
    <header className="barra">
      <a className="barra__voltar" href="#/">
        <IconeVoltar /> Trocar template
      </a>
      <div className="barra__linha">
        {titulo ? <h1 className="marca">Chapa 41</h1> : <p className="marca">Chapa 41</p>}
        <p className="selo-mesa" data-testid="mesa">Mesa {mesa}</p>
      </div>
    </header>
  );
}
