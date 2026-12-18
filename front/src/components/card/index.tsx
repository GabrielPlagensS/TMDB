import { img, nome, ano, tipo, type Titulo } from "../../types";

export default function Card({ t, abrir, largura = "" }: { t: Titulo; abrir: (t: Titulo) => void; largura?: string }) {
  return (
    <button onClick={() => abrir(t)} className={`${largura} poster min-w-0 shrink-0 cursor-pointer snap-start text-left`}>
      <span className="cover">
        <span>Sem pôster</span>
        {t.poster_path && <img src={img(t.poster_path)} alt="" loading="lazy" onError={e => e.currentTarget.hidden = true} />}
        {t.vote_average > 0 && <span className="rating">★ {t.vote_average.toFixed(1)}</span>}
      </span>
      <span className="mt-2 block truncate font-semibold" title={nome(t)}>{nome(t)}</span>
      <span className="text-sm text-[#b9b4ca]">{[tipo(t) === "movie" ? "Filme" : "Série", ano(t)].filter(Boolean).join(" · ")}</span>
    </button>
  );
}
