export type Titulo = {
  id: number; media_type?: "movie" | "tv"; title?: string; name?: string;
  overview: string; poster_path: string | null; backdrop_path: string | null;
  vote_average: number; release_date?: string; first_air_date?: string;
};
export const nome = (t: Titulo) => t.title ?? t.name ?? "";
export const tipo = (t: Titulo) => t.media_type ?? (t.title ? "movie" : "tv");
export const ano = (t: Titulo) => (t.release_date ?? t.first_air_date ?? "").slice(0, 4);
export const img = (p: string, w = "w342") => `https://image.tmdb.org/t/p/${w}${p}`;
