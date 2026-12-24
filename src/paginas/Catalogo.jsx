import { Link, useParams, useSearchParams } from "react-router-dom";
import { buscarPecas, categorias, grupos, pecas } from "../dados/catalogo.js";
import { GradePecas } from "../componentes/GradePecas.jsx";
import { NaoEncontrada } from "./NaoEncontrada.jsx";

export function Catalogo() {
  const { categoria: slug } = useParams();
  const [params, setParams] = useSearchParams();
  const busca = params.get("q") ?? "";
  const categoria = categorias.find((item) => item.slug === slug);
  const filtradas = buscarPecas(busca, slug);

  if (slug && !categoria) return <NaoEncontrada />;

  return (
    <main className="largura catalogo">
      <div className="catalogo-topo">
        <div>
          <h1>{categoria?.nome ?? "Catálogo"}</h1>
          <p>
            {categoria?.resumo ??
              "Todas as peças da loja. Consulte valor e disponibilidade pelo WhatsApp."}
          </p>
        </div>
        <form className="busca" role="search" onSubmit={(evento) => evento.preventDefault()}>
          <label htmlFor="busca">{categoria ? "Buscar nesta categoria" : "Buscar no catálogo"}</label>
          <div>
            <input
              id="busca"
              type="search"
              value={busca}
              placeholder="Peça, cor ou estampa"
              autoComplete="off"
              onChange={(evento) =>
                setParams(evento.target.value ? { q: evento.target.value } : {}, { replace: true })
              }
            />
          </div>
        </form>
      </div>
      <div className="catalogo-corpo">
        <nav className="indice" aria-label="Categorias do catálogo">
          <Link to="/catalogo" className={!slug ? "active" : undefined}>
            Todas as peças <span>{pecas.length}</span>
          </Link>
          {grupos.map((grupo) => (
            <div key={grupo}>
              <h2>{grupo}</h2>
              {categorias
                .filter((item) => item.grupo === grupo)
                .map((item) => (
                  <Link
                    key={item.slug}
                    to={`/catalogo/${item.slug}`}
                    className={slug === item.slug ? "active" : undefined}
                  >
                    {item.nome} <span>{item.produtos.length}</span>
                  </Link>
                ))}
            </div>
          ))}
        </nav>
        <section aria-label="Peças">
          <p className="contagem" role="status">
            {filtradas.length} {filtradas.length === 1 ? "peça" : "peças"}
          </p>
          {filtradas.length > 0 ? (
            <GradePecas
              itens={filtradas}
              formato={categoria?.formato ?? "misto"}
              mostrarCategoria={!categoria}
            />
          ) : (
            <div className="vazio">
              <h2>Nenhuma peça encontrada</h2>
              <p>Tente outra cor ou estampa.</p>
              {categoria ? (
                <Link className="botao contorno" to={`/catalogo?q=${encodeURIComponent(busca)}`}>
                  Buscar em todo o catálogo
                </Link>
              ) : (
                <Link className="botao contorno" to="/catalogo">
                  Limpar busca
                </Link>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
