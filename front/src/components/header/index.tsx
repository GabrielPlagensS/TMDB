export type Aba = "inicio" | "movie" | "tv" | "lista";
const abas: [Aba, string][] = [["inicio", "Início"], ["movie", "Filmes"], ["tv", "Séries"], ["lista", "Minha lista"]];
type Props = { aba: Aba; mudar: (a: Aba) => void; busca: string; buscar: (s: string) => void };

export default function Header({ aba, mudar, busca, buscar }: Props) {
  return (
    <header className="bg-[#3B104F]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 p-4">
        <strong className="text-2xl">Lanterna Roxa</strong>
        <nav className="flex flex-wrap gap-1">
          {abas.map(([id, rotulo]) => (
            <button key={id} onClick={() => mudar(id)} className={`rounded-full px-4 py-1.5 ${aba === id && !busca ? "bg-white text-[#3B104F]" : "hover:bg-white/10"}`}>{rotulo}</button>
          ))}
        </nav>
        <input type="search" value={busca} onChange={(e) => buscar(e.target.value)} placeholder="Buscar filme ou série" aria-label="Buscar" className="w-full rounded-full bg-black/30 px-4 py-2 sm:w-64" />
      </div>
    </header>
  );
}
