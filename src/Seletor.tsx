// Spec 001: escolher o template a visualizar.
import { TEMPLATES } from './templates/registro';

function Previa({ id }: { id: string }) {
  if (id !== 'chapa-41') {
    return (
      <svg className="previa" viewBox="0 0 96 72" aria-hidden="true" focusable="false">
        <rect x="1" y="1" width="94" height="70" fill="#F4F5F1" stroke="#9A9C93" strokeDasharray="4 4" />
      </svg>
    );
  }
  return (
    <svg className="previa" viewBox="0 0 96 72" aria-hidden="true" focusable="false">
      <rect width="96" height="72" fill="#E9ECE4" />
      <rect width="96" height="18" fill="#14453A" />
      <rect x="8" y="6" width="30" height="6" fill="#FBFBF8" />
      <rect x="66" y="5" width="22" height="8" fill="#FBFBF8" />
      {[24, 40, 56].map((y) => (
        <g key={y}>
          <rect x="8" y={y} width="12" height="10" rx="3" fill="#D99A4E" stroke="#1D1C18" />
          <rect x="24" y={y + 1} width="36" height="3" fill="#1D1C18" />
          <rect x="24" y={y + 6} width="26" height="2" fill="#55574F" />
          <rect x="70" y={y + 1} width="18" height="3" fill="#1D1C18" />
        </g>
      ))}
    </svg>
  );
}

export function Seletor() {
  return (
    <main className="seletor">
      <h1 className="seletor__titulo">Templates de cardápio</h1>
      <p className="seletor__apoio">Escolha o modelo para apresentar. Tudo o que acontece dentro dele é uma simulação.</p>
      <ul className="seletor__lista">
        {TEMPLATES.map((t) => (
          <li key={t.id}>
            {t.disponivel ? (
              <a className="modelo" href={`#/${t.id}`} data-testid={`template-${t.id}`}>
                <Previa id={t.id} />
                <span className="modelo__texto">
                  <span className="modelo__nome">{t.nome}</span>
                  <span className="modelo__tipo">{t.tipo}</span>
                </span>
                <span className="modelo__acao">Abrir</span>
              </a>
            ) : (
              <div className="modelo modelo--indisponivel" aria-disabled="true" data-testid={`template-${t.id}`}>
                <Previa id={t.id} />
                <span className="modelo__texto">
                  <span className="modelo__nome">{t.nome}</span>
                  <span className="modelo__tipo">Indisponível no protótipo</span>
                </span>
                <span className="selo">Em breve</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
