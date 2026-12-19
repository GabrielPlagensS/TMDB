<div align="center">
  <img src="./front/public/favicon.svg" width="64" alt="">
  <h1>Lanterna Roxa</h1>
  <p>Descubra filmes e séries, assista a trailers e guarde o que quer ver depois.</p>
  <p><strong><a href="https://lanternaroxa.vercel.app">Abrir o catálogo</a></strong> · <a href="#como-executar">Executar localmente</a></p>
</div>

## Explore o catálogo

Na página inicial, você pode conferir os destaques da semana, os filmes em cartaz e as séries populares. Abra um título para ver a sinopse, a avaliação e o trailer, quando disponível.

- **Busca** — encontre filmes e séries pelo nome, com resultados em português do Brasil quando houver tradução.
- **Detalhes** — na versão publicada, consulte a duração dos filmes em horas e minutos ou o número de temporadas das séries.
- **Minha lista** — salve e remova títulos sem criar conta. A lista fica no navegador atual e não é sincronizada entre dispositivos.

## Como funciona

A interface usa **React**, **TypeScript** e **Tailwind CSS**. O **Vite** executa o servidor de desenvolvimento e gera a versão de produção, hospedada na **Vercel**.

O catálogo consulta a API do TMDB com **Axios**. A busca aguarda 350 ms após a última alteração no campo e cancela a consulta anterior quando o texto muda. A página inicial reutiliza os dados da primeira seção para montar o destaque, evitando uma segunda chamada para os mesmos títulos.

## Como executar

Use Node.js 22.12 ou superior e npm. Você também precisa de uma [chave de API v3 do TMDB](https://www.themoviedb.org/settings/api).

### 1. Instale as dependências do front-end

```bash
git clone https://github.com/GabrielPlagensS/TMDB.git
cd TMDB/front
npm ci
```

### 2. Configure o acesso ao catálogo

Na pasta `front`, copie `.env.example` para `.env.local` e preencha a variável com a sua chave.

```dotenv
VITE_TMDB_API_KEY=sua_chave_v3
```

O Git ignora o arquivo `.env.local`. O Vite inclui variáveis com prefixo `VITE_` no JavaScript enviado ao navegador, onde seus valores ficam visíveis.

### 3. Inicie a aplicação

```bash
npm run dev
```

Abra o endereço exibido no terminal, normalmente [localhost:5173](http://localhost:5173). Execute os demais comandos também na pasta `front`.

| Comando | Função |
| --- | --- |
| `npm run lint` | Analisa o código com Oxlint |
| `npm run build` | Verifica os tipos e gera a pasta `dist` |
| `npm run preview` | Serve o build localmente para conferência |

## Publicação na Vercel

Selecione `front` como diretório raiz e **Vite** como framework. Configure `VITE_TMDB_API_KEY` nos ambientes de produção e pré-visualização. Se o catálogo não carregar após uma mudança na chave, confira a variável no ambiente usado e faça um novo deploy para incorporar o valor atualizado.

---

Desenvolvido por [Gabriel Plagens Schuinsekel](https://github.com/GabrielPlagensS).

Este produto usa a API do [TMDB](https://www.themoviedb.org/), mas não é endossado nem certificado pelo TMDB.
