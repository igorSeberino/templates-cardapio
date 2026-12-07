import { useEffect } from 'react';
import { navegar, useRota } from './rota';
import { Seletor } from './Seletor';
import { Chapa41 } from './templates/chapa41/Chapa41';
import { TEMPLATES } from './templates/registro';

export function App() {
  const rota = useRota();
  const [template] = rota.caminho;
  const conhecido = template === undefined || TEMPLATES.some((t) => t.id === template && t.disponivel);

  // Spec 001, casos de borda: template inexistente ou indisponível volta à página inicial.
  useEffect(() => {
    if (!conhecido) navegar('/');
  }, [conhecido]);

  useEffect(() => {
    document.title = template === 'chapa-41' ? 'Chapa 41 · Cardápio' : 'Templates de cardápio';
    window.scrollTo?.(0, 0);
  }, [template, rota.caminho.length]);

  if (template === 'chapa-41') return <Chapa41 rota={rota} />;
  return <Seletor />;
}
