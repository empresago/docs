import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type GuiaItem = {
  title: string;
  to: string;
  description: ReactNode;
};

const GuiaList: GuiaItem[] = [
  {
    title: 'Pesos automáticos',
    to: '/pesos-automaticos',
    description: (
      <>
        Deixe a GoAB mover o tráfego para a variante que está convertendo melhor. Entenda o
        ciclo de ajuste e a estatística por trás: probabilidade de ser a melhor, degraus e
        limites.
      </>
    ),
  },
  {
    title: 'Conectar o MCP',
    to: '/conectar-mcp',
    description: (
      <>
        Conecte o Claude Code à GoAB por OAuth: registre o servidor, faça login pelo navegador e
        escolha quais contas e permissões o agente terá. Passo a passo com prints da tela real.
      </>
    ),
  },
  {
    title: 'CSP: o que liberar',
    to: '/csp',
    description: (
      <>
        Seu site usa Content-Security-Policy? Veja quais endereços e caminhos da GoAB liberar para
        testes A/B, redirecionamento, pré-visualização, heatmap, editor visual e pesquisa web, e para que serve cada um.
      </>
    ),
  },
  {
    title: 'URLs virtuais e GTM',
    to: '/urls-virtuais',
    description: (
      <>
        Seu site é uma SPA ou muda de etapa sem trocar o endereço? Veja como avisar a GoAB que a
        página mudou, pelo código ou pelo Google Tag Manager, para o teste entrar na hora certa.
      </>
    ),
  },
];

export default function HomepageGuias(): ReactNode {
  return (
    <section className={styles.guias}>
      <div className="container">
        <Heading as="h2" className="text--center">
          Guias e conceitos
        </Heading>
        <p className="text--center">
          Explicações sobre como recursos da plataforma funcionam por dentro.
        </p>
        <div className={styles.cards}>
          {GuiaList.map(({title, to, description}) => (
            <Link key={to} to={to} className={styles.card}>
              <Heading as="h3">{title}</Heading>
              <p>{description}</p>
              <span className={styles.cta}>Ler o guia →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
