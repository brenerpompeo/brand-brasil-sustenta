import tokens from "./data/tokens.json";
import "./index.css";

const components = [
  ["Header e navegação", "Cabeçalho editorial, menu móvel, foco e contraste."],
  ["Bento de vidro", "Cartões fotográficos com placa legível, curvas consistentes e fallback opaco."],
  ["Ação", "Pílulas de CTA com alvo mínimo de 44 px e seta como ícone."],
  ["Kicker e índice", "Antonio para assinatura e Geist Mono para orientação editorial."],
  ["Estados", "Loading, vazio, erro e acesso restrito com a mesma linguagem."],
  ["Tema", "Papel e tinta no claro, com contraste preservado no escuro."],
] as const;

function App() {
  return (
    <div className="brand-shell">
      <header className="brand-header">
        <a className="brand-mark" href="#top" aria-label="Brasil Sustenta — sistema de marca">
          BRASIL<br />SUSTENTA<span>.</span>
        </a>
        <nav aria-label="Navegação do guia">
          <a href="#tokens">Tokens</a>
          <a href="#componentes">Componentes</a>
          <a href="#governanca">Governança</a>
        </nav>
      </header>
      <main id="top" className="brand-main">
        <section className="brand-hero" aria-labelledby="titulo">
          <div>
            <div className="brand-kicker">Design system v{tokens._meta.version}</div>
            <h1 id="titulo">Uma marca viva, verificável e consistente.</h1>
            <p>
              Este é o guia oficial do Brasil Sustenta. A mesma linguagem editorial
              orienta o site público, o CMS e o app: papel, tinta, verde, amarelo,
              azul, fotografia, texto claro e componentes acessíveis.
            </p>
          </div>
        </section>
        <section id="tokens" className="brand-section" aria-labelledby="tokens-title">
          <h2 id="tokens-title">Tokens aprovados</h2>
          <div className="token-grid">
            {tokens.color.base.concat(tokens.color.persona).map(token => (
              <article className="token-card" key={token.var}>
                <div className="swatch" style={{ background: token.hex }} aria-hidden="true" />
                <strong>{token.label}</strong>
                <code>{token.var}</code>
                <code>{token.hex}</code>
                <p>{token.use}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="componentes" className="brand-section" aria-labelledby="componentes-title">
          <h2 id="componentes-title">Referências de componentes</h2>
          <div className="component-grid">
            {components.map(([title, description]) => (
              <article className="component-card" key={title}>
                <strong>{title}</strong>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="governanca" className="brand-section" aria-labelledby="governanca-title">
          <h2 id="governanca-title">Como uma mudança chega ao produto</h2>
          <p>
            As alterações deste guia são propostas em Pull Requests e passam por
            revisão humana antes da publicação. Os artefatos de tokens permitem
            sincronizar o site por um novo Pull Request. O painel de aprovação no
            CMS e a integração com o app ainda estão planejados.
          </p>
        </section>
      </main>
      <footer className="brand-footer">
        Brasil Sustenta · fonte: src/data/tokens.json · snapshot {tokens._meta.snapshot}
      </footer>
    </div>
  );
}

export default App;
