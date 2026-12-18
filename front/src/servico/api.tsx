import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: (import.meta.env.VITE_TMDB_API_KEY =
      "5cf940a3ab630171444dd92fb543a725"),
    language: "pt-BR",
  },
});

export default api;
