// Roteamento por hash: o GitHub Pages só serve arquivos estáticos (D1) e não tem fallback de SPA.
import { useEffect, useState } from 'react';

export interface Rota {
  caminho: string[];
  busca: URLSearchParams;
}

export function lerRota(href: string = window.location.href): Rota {
  const url = new URL(href);
  const hash = url.hash.replace(/^#/, '') || '/';
  const [caminho = '/', buscaHash = ''] = hash.split('?');
  const busca = new URLSearchParams(url.search);
  // A busca dentro do hash vence a da URL (o QR code pode usar qualquer uma das duas).
  new URLSearchParams(buscaHash).forEach((v, k) => busca.set(k, v));
  return { caminho: caminho.split('/').filter(Boolean), busca };
}

export function navegar(destino: string): void {
  window.location.hash = destino.startsWith('#') ? destino : `#${destino}`;
}

export function useRota(): Rota {
  const [rota, setRota] = useState<Rota>(() => lerRota());
  useEffect(() => {
    const atualizar = () => setRota(lerRota());
    window.addEventListener('hashchange', atualizar);
    return () => window.removeEventListener('hashchange', atualizar);
  }, []);
  return rota;
}
