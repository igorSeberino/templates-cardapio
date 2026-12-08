import { lerMesa } from '../../domain/mesa';
import type { Rota } from '../../rota';
import { Acompanhamento } from './Acompanhamento';
import { Cardapio } from './Cardapio';
import { Chapa41Provider } from './estado';
import './chapa41.css';

export function Chapa41({ rota }: { rota: Rota }) {
  const mesa = lerMesa(rota.busca.get('mesa'));
  const [, secao, numero] = rota.caminho;
  return (
    <Chapa41Provider mesa={mesa}>
      {secao === 'pedido' && numero ? <Acompanhamento numero={Number(numero)} /> : <Cardapio />}
    </Chapa41Provider>
  );
}
