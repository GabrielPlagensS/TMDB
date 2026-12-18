import { useEffect, useRef, useState } from "react";
import api from "../../servico/api";
import Card from "../../components/card";
import { ano, img, nome, tipo, type Titulo } from "../../types";
import type { Aba } from "../../components/header";

const secoes: Record<Exclude<Aba, "lista">, [string, string][]> = {
  inicio: [["Em alta na semana", "/trending/all/week"], ["Nos cinemas", "/movie/now_playing"], ["Séries populares", "/tv/popular"]],
  movie: [["Populares", "/movie/popular"], ["Mais bem avaliados", "/movie/top_rated"], ["Em breve", "/movie/upcoming"]],
  tv: [["Populares", "/tv/popular"], ["Mais bem avaliadas", "/tv/top_rated"], ["No ar", "/tv/on_the_air"]],
};

function useTitulos(url: string, query?: string) {
  const [dados, setDados] = useState<Titulo[]>([]);
  const [estado, setEstado] = useState("Carregando…");
  const [tentativa, repetir] = useState(0);
  useEffect(() => {
    const c = new AbortController();
    const espera = setTimeout(() => {
      api.get(url, { params: { query }, signal: c.signal })
        .then((r) => {
          const lista = r.data.results.filter((t: { media_type?: string }) => t.media_type !== "person");
          setDados(lista);
          setEstado(lista.length ? "" : "Nada encontrado. Tente outro nome.");
        })
        .catch(() => { if (!c.signal.aborted) setEstado("Não foi possível carregar os títulos."); });
    }, query ? 350 : 0);
    return () => { clearTimeout(espera); c.abort(); };
  }, [url, query, tentativa]);
  const mensagem = estado && <div className="status" role="status">
    {estado}
    {estado.startsWith("Não") && <button onClick={() => { setEstado("Carregando…"); repetir(n => n + 1); }}>Tentar novamente</button>}
  </div>;
  return { dados, mensagem };
}

type Abrir = { abrir: (t: Titulo) => void };

function Fileira({ titulo, url, abrir, destaque }: Abrir & { destaque: boolean; titulo: string; url: string }) {
  const { dados, mensagem } = useTitulos(url);
  const trilho = useRef<HTMLDivElement>(null);
  // avança uma "página" inteira de cartazes (largura visível + o espaço de 1rem)
  const passar = (lado: 1 | -1) => trilho.current?.scrollBy({ left: lado * (trilho.current.clientWidth + 16), behavior: "smooth" });
  return (
    <>
      {destaque && !mensagem && <Destaque dados={dados} abrir={abrir} />}
      <section>
        <div className="row-title">
          <h2>{titulo}</h2>
          {!mensagem && <>
            <button onClick={() => passar(-1)} aria-label={`Voltar em ${titulo}`}>‹</button>
            <button onClick={() => passar(1)} aria-label={`Avançar em ${titulo}`}>›</button>
          </>}
        </div>
        {mensagem || <div ref={trilho} className="flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none]">
            {dados.map((t) => <Card key={tipo(t) + t.id} t={t} abrir={abrir} largura="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-5rem)/6)]" />)}
        </div>}
      </section>
    </>
  );
}

function Destaque({ dados, abrir }: Abrir & { dados: Titulo[] }) {
  const [i, setI] = useState(0);
  const opcoes = dados.filter((t) => t.backdrop_path).slice(0, 5);
  const t = opcoes[i];
  if (!t) return null;
  return (
    <section className="hero" aria-label="Destaques">
      <img key={t.backdrop_path} className="scene" src={img(t.backdrop_path!, "w1280")} alt="" />
      <div className="summary">
        <div className="meta">
          <strong>Em destaque</strong>
          {tipo(t) === "movie" ? "Filme" : "Série"} {ano(t)}
          {t.vote_average > 0 && <span>★ {t.vote_average.toFixed(1)}</span>}
        </div>
        <h1>{nome(t)}</h1>
        <p>{t.overview}</p>
        <button className="details" onClick={() => abrir(t)}>Ver detalhes <span aria-hidden="true">→</span></button>
      </div>
      <div className="selectors">
        {opcoes.map((o, n) => (
          <button key={tipo(o) + o.id} onClick={() => setI(n)} aria-label={nome(o)} aria-pressed={n === i}>
            <img src={img(o.backdrop_path!, "w300")} alt="" />
          </button>
        ))}
      </div>
    </section>
  );
}

function Grade({ itens, abrir }: Abrir & { itens: Titulo[] }) {
  return <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">{itens.map((t) => <Card key={tipo(t) + t.id} t={t} abrir={abrir} />)}</div>;
}

function Busca({ query, abrir }: Abrir & { query: string }) {
  const { dados, mensagem } = useTitulos("/search/multi", query);
  return <section><h1>Resultados para “{query}”</h1>{mensagem || <Grade itens={dados} abrir={abrir} />}</section>;
}

export default function Home({ aba, busca, lista, abrir }: Abrir & { aba: Aba; busca: string; lista: Titulo[] }) {
  return (
    <main className="mx-auto max-w-7xl space-y-10 p-4">
      {busca.trim() ? <Busca key={busca.trim()} query={busca.trim()} abrir={abrir} />
        : aba === "lista" ? <section><h1>Minha lista</h1>{lista.length ? <Grade itens={lista} abrir={abrir} /> : <p className="status">Sua lista está vazia. Abra um título e salve.</p>}</section>
        : secoes[aba].map(([titulo, url], i) => (
          <Fileira key={url} destaque={i === 0} titulo={titulo} url={url} abrir={abrir} />
        ))}
    </main>
  );
}
