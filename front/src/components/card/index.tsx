import { img, nome, ano, type Titulo } from "../../types";

export default function Card({ t, abrir, largura = "w-36 sm:w-44" }: { t: Titulo; abrir: (t: Titulo) => void; largura?: string }) {
  return (
    <button onClick={() => abrir(t)} className={`${largura} shrink-0 cursor-pointer snap-start text-left`}>
      {t.poster_path
        ? <img src={img(t.poster_path)} alt="" loading="lazy" className="aspect-[2/3] w-full rounded-[5%] object-cover" />
        : <div className="aspect-[2/3] rounded-[5%] bg-[#3B104F]" />}
      <p className="mt-2 truncate font-semibold">{nome(t)}</p>
      <p className="text-sm text-purple-200/70">{ano(t)} · ★ {t.vote_average.toFixed(1)}</p>
    </button>
  );
}
