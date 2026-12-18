import { useEffect, useRef, useState } from "react";
import api from "../../servico/api";
import Card from "../../components/card";
import { img, nome, tipo, type Titulo } from "../../types";
import type { Aba } from "../../components/header";

const secoes: Record<Exclude<Aba, "lista">, [string, string][]> = {
  inicio: [["Em alta na semana", "/trending/all/week"], ["Nos cinemas", "/movie/now_playing"], ["Séries populares", "/tv/popular"]],
  movie: [["Populares", "/movie/popular"], ["Mais bem avaliados", "/movie/top_rated"], ["Em breve", "/movie/upcoming"]],
  tv: [["Populares", "/tv/popular"], ["Mais bem avaliadas", "/tv/top_rated"], ["No ar", "/tv/on_the_air"]],
};

function useTitulos(url: string, query?: string) {
  const [dados, setDados] = useState<Titulo[]>([]);
  const [estado, setEstado] = useState("Carregando…");
  useEffect(() => {
    const c = new AbortController();
    setEstado("Carregando…");
    const espera = setTimeout(() => {
      api.get(url, { params: { query }, signal: c.signal })
        .then((r) => {
          const lista = r.data.results.filter((t: { media_type?: string }) => t.media_type !== "person");
          setDados(lista);
          setEstado(lista.length ? "" : "Nada encontrado. Tente outro nome.");
        })
        .catch(() => { if (!c.signal.aborted) setEstado("Não foi possível carregar. Confira a chave em .env.local e sua conexão."); });
    }, query ? 350 : 0);
    return () => { clearTimeout(espera); c.abort(); };
  }, [url, query]);
  return { dados, estado };
}

type Abrir = { abrir: (t: Titulo) => void };

function Fileira({ titulo, url, abrir }: Abrir & { titulo: string; url: string }) {
  const { dados, estado } = useTitulos(url);
  const trilho = useRef<HTMLDivElement>(null);
  // avança uma "página" inteira de cartazes (largura visível + o espaço de 1rem)
  const passar = (lado: 1 | -1) => trilho.current?.scrollBy({ left: lado * (trilho.current.clientWidth + 16), behavior: "smooth" });
  const seta = "shrink-0 cursor-pointer rounded-full bg-white/10 size-9 text-2xl leading-none hover:bg-white/25";
  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold">{titulo}</h2>
      {estado ? <p>{estado}</p> : <div className="flex items-center gap-2">
          <button onClick={() => passar(-1)} aria-label={`Voltar em ${titulo}`} className={seta}>‹</button>
          <div ref={trilho} className="flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none]">
            {dados.map((t) => <Card key={t.id} t={t} abrir={abrir} largura="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-5rem)/6)]" />)}
          </div>
          <button onClick={() => passar(1)} aria-label={`Avançar em ${titulo}`} className={seta}>›</button>
        </div>}
    </section>
  );
}

// Destaque: o público escolhe entre 5 títulos, sem troca automática
function Destaque({ url, abrir }: Abrir & { url: string }) {
  const { dados } = useTitulos(url);
  const [i, setI] = useState(0);
  const opcoes = dados.filter((t) => t.backdrop_path).slice(0, 5);
  const t = opcoes[i];
  if (!t) return null;
  return (
    <section>
      <div className="flex min-h-96 flex-col justify-end rounded-3xl bg-cover bg-center p-6 sm:p-10"
        style={{ backgroundImage: `linear-gradient(to top, #14061d, transparent 80%), url(${img(t.backdrop_path!, "w1280")})` }}>
        <h1 className="max-w-2xl text-4xl font-extrabold sm:text-6xl">{nome(t)}</h1>
        <p className="mt-3 line-clamp-3 max-w-xl">{t.overview}</p>
        <button onClick={() => abrir(t)} className="mt-4 self-start rounded-full bg-amber-300 px-6 py-2 font-semibold text-black">Ver trailer e detalhes</button>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {opcoes.map((o, n) => (
          <button key={o.id} onClick={() => setI(n)} aria-label={nome(o)} aria-pressed={n === i} className={`overflow-hidden rounded-lg border-2 ${n === i ? "border-amber-300" : "border-transparent opacity-50"}`}>
            <img src={img(o.backdrop_path!, "w300")} alt="" />
          </button>
        ))}
      </div>
    </section>
  );
}

function Grade({ itens, abrir }: Abrir & { itens: Titulo[] }) {
  return <div className="flex flex-wrap gap-4">{itens.map((t) => <Card key={tipo(t) + t.id} t={t} abrir={abrir} />)}</div>;
}

function Busca({ query, abrir }: Abrir & { query: string }) {
  const { dados, estado } = useTitulos("/search/multi", query);
  return estado ? <p>{estado}</p> : <Grade itens={dados} abrir={abrir} />;
}

export default function Home({ aba, busca, lista, abrir }: Abrir & { aba: Aba; busca: string; lista: Titulo[] }) {
  return (
    <main className="mx-auto max-w-7xl space-y-10 p-4">
      {busca.trim() ? <Busca query={busca.trim()} abrir={abrir} />
        : aba === "lista" ? (lista.length ? <Grade itens={lista} abrir={abrir} /> : <p>Sua lista está vazia. Abra um título e salve.</p>)
        : <>
            <Destaque key={aba} url={secoes[aba][0][1]} abrir={abrir} />
            {secoes[aba].map(([titulo, url]) => <Fileira key={url} titulo={titulo} url={url} abrir={abrir} />)}
          </>}
    </main>
  );
}
