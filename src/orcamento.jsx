import { createContext, useContext, useEffect, useRef, useState } from "react";
import { pecaPorSlug } from "./dados/catalogo.js";
import { WhatsAppLink } from "./whatsapp.jsx";

const CHAVE = "entre-sonhos:orcamento";
const OrcamentoContext = createContext(null);

function lerLista() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE) ?? "[]");
    return Array.isArray(lista)
      ? lista.filter(
          (item) =>
            !!pecaPorSlug(item?.slug) &&
            typeof item.tamanho === "string" &&
            Number.isInteger(item.quantidade) &&
            item.quantidade > 0,
        )
      : [];
  } catch {
    return [];
  }
}

export function useOrcamento() {
  const contexto = useContext(OrcamentoContext);
  if (!contexto) throw new Error("useOrcamento precisa do OrcamentoProvider");
  return contexto;
}

export function OrcamentoProvider({ children }) {
  const [lista, setLista] = useState(lerLista);
  const dialogo = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(lista));
    } catch {
      /* ignore quota */
    }
  }, [lista]);

  const abrir = () => dialogo.current?.showModal();
  const fechar = () => dialogo.current?.close();

  const alterar = (slug, tamanho, delta) => {
    setLista((atual) => {
      if (atual.some((item) => item.slug === slug && item.tamanho === tamanho)) {
        return atual
          .map((item) =>
            item.slug === slug && item.tamanho === tamanho
              ? { ...item, quantidade: item.quantidade + delta }
              : item,
          )
          .filter((item) => item.quantidade > 0);
      }
      return [...atual, { slug, tamanho, quantidade: 1 }];
    });
  };

  const itens = lista.flatMap((item) => {
    const peca = pecaPorSlug(item.slug);
    return peca ? [{ ...item, ...peca }] : [];
  });

  const mensagem = [
    "Olá! Gostaria de um orçamento destas peças:",
    ...itens.map(
      (item) =>
        `- ${item.quantidade}x ${item.categoria.nome}: ${item.produto.nome}${item.tamanho ? ` (${item.tamanho})` : ""}`,
    ),
  ].join("\n");

  const total = lista.reduce((soma, item) => soma + item.quantidade, 0);

  return (
    <OrcamentoContext.Provider
      value={{
        total,
        abrir,
        adicionar: (slug, tamanho = "") => {
          alterar(slug, tamanho, 1);
          abrir();
        },
      }}
    >
      {children}
      <dialog
        ref={dialogo}
        className="orcamento"
        aria-labelledby="titulo-orcamento"
        onClick={(evento) => evento.target === evento.currentTarget && fechar()}
      >
        <div className="orcamento-conteudo">
          <header>
            <h2 id="titulo-orcamento">Lista de orçamento</h2>
            <button type="button" className="texto-botao" onClick={fechar}>
              Fechar
            </button>
          </header>
          {itens.length === 0 ? (
            <p className="orcamento-vazio">
              Sua lista está vazia. Adicione peças do catálogo para pedir o orçamento de uma vez só.
            </p>
          ) : (
            <ul>
              {itens.map((item) => (
                <li key={`${item.slug}-${item.tamanho}`}>
                  <img src={item.produto.foto} alt="" />
                  <div>
                    <strong>{item.produto.nome}</strong>
                    <small>
                      {item.categoria.nome}
                      {item.tamanho ? `, ${item.tamanho}` : ""}
                    </small>
                    <div className="quantidade">
                      <button
                        type="button"
                        className="texto-botao"
                        onClick={() => alterar(item.slug, item.tamanho, -1)}
                        aria-label={
                          item.quantidade === 1
                            ? `Remover ${item.produto.nome}`
                            : `Diminuir ${item.produto.nome}`
                        }
                      >
                        {item.quantidade === 1 ? "Remover" : "Menos"}
                      </button>
                      <span aria-live="polite">{item.quantidade}</span>
                      <button
                        type="button"
                        className="texto-botao"
                        onClick={() => alterar(item.slug, item.tamanho, 1)}
                        aria-label={`Aumentar ${item.produto.nome}`}
                      >
                        Mais
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <footer>
            {itens.length > 0 && (
              <WhatsAppLink origem="orcamento" mensagem={mensagem} className="botao ouro">
                Enviar pelo WhatsApp
              </WhatsAppLink>
            )}
            <button type="button" className="botao contorno" onClick={fechar}>
              Continuar vendo
            </button>
          </footer>
        </div>
      </dialog>
    </OrcamentoContext.Provider>
  );
}
