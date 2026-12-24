import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { pecaPorSlug } from "../dados/catalogo.js";
import { loja } from "../dados/loja.js";
import { useOrcamento } from "../orcamento.jsx";
import { WhatsAppLink } from "../whatsapp.jsx";
import { GradePecas } from "../componentes/GradePecas.jsx";
import { NaoEncontrada } from "./NaoEncontrada.jsx";

export function Produto() {
  const { slug } = useParams();
  const peca = pecaPorSlug(slug);
  if (!peca) return <NaoEncontrada />;
  return <ProdutoDetalhe key={peca.produto.slug} {...peca} />;
}

function ProdutoDetalhe({ categoria, produto }) {
  const [tamanho, setTamanho] = useState("");
  const { adicionar } = useOrcamento();
  const mensagem = `Olá! Vi no site: ${categoria.nome}, ${produto.nome}${tamanho ? `, tamanho ${tamanho}` : ""}. Gostaria de consultar valor e disponibilidade.`;
  const relacionados = categoria.produtos
    .filter((item) => item !== produto)
    .slice(0, 4)
    .map((item) => ({ categoria, produto: item }));

  return (
    <main className="largura pagina-produto">
      <nav className="trilha" aria-label="Você está em">
        <Link to="/catalogo">Catálogo</Link>
        {" / "}
        <Link to={`/catalogo/${categoria.slug}`}>{categoria.nome}</Link>
        {" / "}
        <span>{produto.nome}</span>
      </nav>
      <article className="produto">
        <img src={produto.foto} alt={`${categoria.nome}, ${produto.nome}`} />
        <div>
          <p className="produto-categoria">{categoria.nome}</p>
          <h1>{produto.nome}</h1>
          <div className="produto-descricao">
            <h2>Descrição</h2>
            <p>{produto.detalhe}</p>
          </div>
          <p className="consulta">Sob consulta</p>
          {!categoria.tamanhosCama && (
            <p className="produto-nota">Tamanho e disponibilidade são confirmados no atendimento.</p>
          )}
          {categoria.tamanhosCama && (
            <fieldset className="tamanhos">
              <legend>Tamanho da cama</legend>
              {loja.tamanhosCama.map((item) => (
                <label key={item}>
                  <input
                    type="radio"
                    name="tamanho"
                    checked={tamanho === item}
                    onChange={() => setTamanho(item)}
                  />
                  <span>{item}</span>
                </label>
              ))}
              <small>Confirme a disponibilidade do tamanho no atendimento.</small>
            </fieldset>
          )}
          <div className="acoes">
            <button
              type="button"
              className="botao ouro"
              onClick={() => adicionar(produto.slug, tamanho)}
            >
              Adicionar ao orçamento
            </button>
            <WhatsAppLink origem="produto" mensagem={mensagem} className="botao contorno">
              Consultar esta peça
            </WhatsAppLink>
          </div>
        </div>
      </article>
      {relacionados.length > 0 && (
        <section className="relacionados">
          <h2>Mais em {categoria.nome}</h2>
          <GradePecas itens={relacionados} formato={categoria.formato} mostrarCategoria={false} />
        </section>
      )}
    </main>
  );
}
