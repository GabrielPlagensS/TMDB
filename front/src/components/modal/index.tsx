import { useEffect, useRef, useState } from "react";
import api from "../../servico/api";
import { img, nome, ano, tipo, type Titulo } from "../../types";

type Props = { t: Titulo; salvo: boolean; alternar: () => void; fechar: () => void };

export default function Modal({ t, salvo, alternar, fechar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [trailer, setTrailer] = useState<string | null>();

  useEffect(() => {
    ref.current?.showModal();
    const controller = new AbortController();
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
        <p className="text-purple-200/70">{ano(t)} · ★ {t.vote_average.toFixed(1)}{trailer === null && " · sem trailer disponível"}</p>
        <p>{t.overview || "Sinopse não disponível em português."}</p>
        <button onClick={alternar} className="mr-3 rounded-full bg-violet-300 px-5 py-2 font-semibold text-black">
          {salvo ? "Remover da minha lista" : "Salvar na minha lista"}
        </button>
        <button onClick={() => ref.current?.close()} className="rounded-full border border-white/30 px-5 py-2">Fechar</button>
      </div>
    </dialog>
  );
}
