export type Aba = "inicio" | "movie" | "tv" | "lista";
const abas: [Aba, string][] = [["inicio", "Início"], ["movie", "Filmes"], ["tv", "Séries"], ["lista", "Minha lista"]];
type Props = { aba: Aba; mudar: (a: Aba) => void; busca: string; buscar: (s: string) => void };

export default function Header({ aba, mudar, busca, buscar }: Props) {
  return (
    <header>
      <div className="bar">
        <button className="brand" onClick={() => mudar("inicio")}><img src="/favicon.svg" alt="" width="36" height="36" />Lanterna <span>Roxa</span></button>
        <nav aria-label="Catálogo">
          {abas.map(([id, rotulo]) => (
            <button key={id} onClick={() => mudar(id)} aria-current={aba === id && !busca.trim() ? "page" : undefined}>{rotulo}</button>
          ))}
        </nav>
        <label className="search">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" value={busca} onChange={(e) => buscar(e.target.value)} placeholder="Buscar filme ou série" aria-label="Buscar" />
        </label>
      </div>
    </header>
  );
}
