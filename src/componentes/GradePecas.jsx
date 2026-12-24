import { Link } from "react-router-dom";
import { useOrcamento } from "../orcamento.jsx";

export function GradePecas({ itens, formato, mostrarCategoria = true }) {
  const { adicionar } = useOrcamento();

  return (
    <ul className={`grade ${formato}`}>
      {itens.map(({ categoria, produto }) => (
        <li key={produto.slug} className={`peca ${categoria.formato}`}>
          <Link to={`/produto/${produto.slug}`}>
            <div className="peca-foto">
              <img
                src={produto.foto}
                alt={`${categoria.nome}, ${produto.nome}`}
                width="740"
                height={categoria.formato === "paisagem" ? 560 : 980}
                loading="lazy"
              />
            </div>
            {mostrarCategoria && <small>{categoria.nome}</small>}
            <h3>{produto.nome}</h3>
            <p>{produto.detalhe}</p>
          </Link>
          <div className="peca-rodape">
            <span>Sob consulta</span>
            <Link to={`/produto/${produto.slug}`}>Ver peça</Link>
            {!categoria.tamanhosCama && (
              <button
                type="button"
                onClick={() => adicionar(produto.slug)}
                aria-label={`Adicionar ${produto.nome} ao orçamento`}
              >
                Orçamento
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
