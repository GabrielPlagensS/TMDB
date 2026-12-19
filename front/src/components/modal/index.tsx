import { useEffect, useRef, useState } from "react";
import api from "../../servico/api";
import { img, nome, ano, tipo, type Titulo } from "../../types";

type Detalhes = {
  runtime?: number | null;
  number_of_seasons?: number | null;
};

function formatarInfo(filme: boolean, dados: Detalhes) {
  const valor = filme ? dados.runtime : dados.number_of_seasons;
  if (!valor || valor < 0 || !Number.isInteger(valor)) {
    return filme ? "Duração indisponível" : "Temporadas indisponíveis";
  }
  if (!filme) return valor === 1 ? "1 temporada" : valor + " temporadas";
  const horas = Math.floor(valor / 60);
  const minutos = valor % 60;
  return [horas && horas + "h", minutos && minutos + "min"].filter(Boolean).join(" ");
}

type Props = { t: Titulo; salvo: boolean; alternar: () => void; fechar: () => void };

export default function Modal({ t, salvo, alternar, fechar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [trailer, setTrailer] = useState<string | null>();

  const [detalhes, setDetalhes] = useState<Detalhes>();

  useEffect(() => {
    ref.current?.showModal();
    const controller = new AbortController();
    api.get<Detalhes>(`/${tipo(t)}/${t.id}`, { signal: controller.signal })
      .then(({ data }) => { if (!controller.signal.aborted) setDetalhes(data ?? {}); })
      .catch(() => { if (!controller.signal.aborted) setDetalhes({}); });

    // trailers em pt-BR são raros, então também aceita inglês
    api.get(`/${tipo(t)}/${t.id}/videos`, { signal: controller.signal, params: { include_video_language: "pt,en" } })
      .then((r) => setTrailer(r.data.results.find((v: { site: string; type: string }) => v.site === "YouTube" && v.type === "Trailer")?.key ?? null))
      .catch(() => { if (!controller.signal.aborted) setTrailer(null); });
    return () => controller.abort();
  }, [t]);

  return (
    <dialog aria-labelledby="detalhes" ref={ref} onClose={fechar} className="m-auto w-[min(92vw,44rem)] rounded-2xl bg-[#191624] text-white backdrop:bg-black/80">
      {trailer
        ? <iframe className="aspect-video w-full" src={`https://www.youtube.com/embed/${trailer}`} title="Trailer" allowFullScreen />
        : t.backdrop_path && <img src={img(t.backdrop_path, "w780")} alt="" className="w-full" />}
      <div className="space-y-3 p-6">
        <h2 id="detalhes" className="text-3xl font-bold">{nome(t)}</h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-purple-100">
          <span>{ano(t)}</span>
          <span aria-live="polite" className="rounded-full bg-violet-400/15 px-3 py-1 font-semibold">
            {detalhes ? formatarInfo(tipo(t) === "movie", detalhes) : "Carregando…"}
          </span>
          <span className="text-amber-200">★ {t.vote_average.toFixed(1)}</span>
          {trailer === null && <span className="text-sm">Sem trailer disponível</span>}
        </div>
        <p>{t.overview || "Sinopse não disponível em português."}</p>
        <button onClick={alternar} className="mr-3 rounded-full bg-violet-300 px-5 py-2 font-semibold text-black">
          {salvo ? "Remover da minha lista" : "Salvar na minha lista"}
        </button>
        <button onClick={() => ref.current?.close()} className="rounded-full border border-white/30 px-5 py-2">Fechar</button>
      </div>
    </dialog>
  );
}
