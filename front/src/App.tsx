import { useState } from "react";
import Header, { type Aba } from "./components/header";
import Home from "./pages/home";
import Modal from "./components/modal";
import { tipo, type Titulo } from "./types";

function ler(): Titulo[] {
  try {
    const itens = JSON.parse(localStorage.getItem("lista") ?? "[]");
    return Array.isArray(itens) ? itens.filter(t => t && Number.isInteger(t.id)
      && typeof (t.title ?? t.name) === "string" && typeof t.vote_average === "number"
      && typeof (t.release_date ?? t.first_air_date ?? "") === "string"
      && typeof (t.overview ?? "") === "string") : [];
  } catch { return []; }
}

export default function App() {
  const [aba, setAba] = useState<Aba>("inicio");
  const [busca, setBusca] = useState("");
  const [aberto, setAberto] = useState<Titulo | null>(null);
  const [lista, setLista] = useState<Titulo[]>(ler);
  const [aviso, setAviso] = useState(false);
  const igual = (a: Titulo, b: Titulo) => a.id === b.id && tipo(a) === tipo(b);
  const salvo = !!aberto && lista.some((t) => igual(t, aberto));

  function alternar() {
    if (!aberto) return;
    const nova = salvo ? lista.filter((t) => !igual(t, aberto)) : [...lista, { ...aberto, media_type: tipo(aberto) }];
    setLista(nova);
    try {
      localStorage.setItem("lista", JSON.stringify(nova));
      setAviso(false);
    } catch { setAviso(true); }
  }

  return (
    <>
      <Header aba={aba} mudar={(a) => { setAba(a); setBusca(""); }} busca={busca} buscar={setBusca} />
      {aviso && <p role="alert" className="text-center text-amber-200">Não foi possível salvar as alterações neste navegador. Elas valem apenas nesta sessão.</p>}
      <Home aba={aba} busca={busca} lista={lista} abrir={setAberto} />
      {aberto && <Modal t={aberto} salvo={salvo} alternar={alternar} fechar={() => setAberto(null)} />}
      <footer className="p-6 text-center text-sm text-purple-200/60">Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.</footer>
    </>
  );
}
