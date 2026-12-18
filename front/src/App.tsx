import { useState } from "react";
import Header, { type Aba } from "./components/header";
import Home from "./pages/home";
import Modal from "./components/modal";
import { tipo, type Titulo } from "./types";

function ler(): Titulo[] {
  try { return JSON.parse(localStorage.getItem("lista") ?? "[]"); } catch { return []; }
}

export default function App() {
  const [aba, setAba] = useState<Aba>("inicio");
  const [busca, setBusca] = useState("");
  const [aberto, setAberto] = useState<Titulo | null>(null);
  const [lista, setLista] = useState<Titulo[]>(ler);
  const igual = (a: Titulo, b: Titulo) => a.id === b.id && tipo(a) === tipo(b);
  const salvo = !!aberto && lista.some((t) => igual(t, aberto));

  function alternar() {
    if (!aberto) return;
    const nova = salvo ? lista.filter((t) => !igual(t, aberto)) : [...lista, { ...aberto, media_type: tipo(aberto) }];
    setLista(nova);
    localStorage.setItem("lista", JSON.stringify(nova));
  }

  return (
    <>
      <Header aba={aba} mudar={(a) => { setAba(a); setBusca(""); }} busca={busca} buscar={setBusca} />
      <Home aba={aba} busca={busca} lista={lista} abrir={setAberto} />
      {aberto && <Modal t={aberto} salvo={salvo} alternar={alternar} fechar={() => setAberto(null)} />}
      <footer className="p-6 text-center text-sm text-purple-200/60">Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.</footer>
    </>
  );
}
