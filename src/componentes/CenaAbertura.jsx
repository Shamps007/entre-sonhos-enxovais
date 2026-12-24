import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { pecaPorSlug } from "../dados/catalogo.js";
import { cenasAbertura } from "../dados/loja.js";
import { WhatsAppLink } from "../whatsapp.jsx";

const cenas = cenasAbertura.map((cena) => {
  const peca = pecaPorSlug(cena.produtoSlug);
  return {
    ...cena,
    imagem: peca?.produto.foto,
    alt: peca ? `${cena.titulo}, ${peca.categoria.nome}` : cena.titulo,
  };
});

export function CenaAbertura() {
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState(null);
  const palco = useRef(null);
  const travada = useRef(false);
  const acumulado = useRef(0);
  const arraste = useRef(null);
  const reduzido = useRef(false);
  const cena = cenas[indice];

  useEffect(() => {
    reduzido.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.style.setProperty("--cena-fundo", cena.fundo);
    raiz.style.setProperty("--cena-brilho", cena.brilho);
    return () => {
      raiz.style.removeProperty("--cena-fundo");
      raiz.style.removeProperty("--cena-brilho");
    };
  }, [cena]);

  function irPara(proximo) {
    if (travada.current) return;
    const destino = (proximo + cenas.length) % cenas.length;
    if (destino === indice) return;
    const direcao = proximo > indice ? "proxima" : "anterior";

    if (reduzido.current) {
      setIndice(destino);
      return;
    }

    travada.current = true;
    setFase({ tipo: "saindo", direcao });
    window.setTimeout(() => {
      setIndice(destino);
      setFase({ tipo: "entrando", direcao });
      window.setTimeout(() => {
        travada.current = false;
        setFase(null);
      }, 420);
    }, 280);
  }

  useEffect(() => {
    function tecla(evento) {
      if (evento.key === "ArrowRight") {
        evento.preventDefault();
        irPara(indice + 1);
      }
      if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        irPara(indice - 1);
      }
    }
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  });

  useEffect(() => {
    const alvo = palco.current;
    if (!alvo) return undefined;

    function palcoVisivel() {
      const caixa = alvo.getBoundingClientRect();
      return caixa.bottom > 120 && caixa.top < window.innerHeight - 80;
    }

    function roda(evento) {
      if (!palcoVisivel() || window.scrollY > 24) return;
      const descendo = evento.deltaY > 0;
      if (descendo && indice >= cenas.length - 1) return;
      if (!descendo && indice <= 0) return;
      evento.preventDefault();
      acumulado.current += evento.deltaY;
      if (Math.abs(acumulado.current) < 28) return;
      irPara(indice + (acumulado.current > 0 ? 1 : -1));
      acumulado.current = 0;
    }

    function inicio(evento) {
      if (evento.target.closest("button, a, input")) return;
      arraste.current = { x: evento.clientX, y: evento.clientY, id: evento.pointerId };
      alvo.setPointerCapture?.(evento.pointerId);
    }

    function fim(evento) {
      if (!arraste.current || arraste.current.id !== evento.pointerId) return;
      const dx = evento.clientX - arraste.current.x;
      const dy = evento.clientY - arraste.current.y;
      arraste.current = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
      irPara(indice + (dx < 0 ? 1 : -1));
    }

    function cancelar() {
      arraste.current = null;
    }

    window.addEventListener("wheel", roda, { passive: false });
    alvo.addEventListener("pointerdown", inicio);
    alvo.addEventListener("pointerup", fim);
    alvo.addEventListener("pointercancel", cancelar);
    return () => {
      window.removeEventListener("wheel", roda);
      alvo.removeEventListener("pointerdown", inicio);
      alvo.removeEventListener("pointerup", fim);
      alvo.removeEventListener("pointercancel", cancelar);
    };
  });

  const total = String(cenas.length).padStart(2, "0");
  const atual = String(indice + 1).padStart(2, "0");
  const peca = pecaPorSlug(cena.produtoSlug);
  const mensagem = peca
    ? `Olá! Vi no site: ${peca.categoria.nome}, ${peca.produto.nome}. Gostaria de consultar valor e disponibilidade.`
    : undefined;

  return (
    <section
      ref={palco}
      className="palco"
      data-palco
      data-saindo={fase?.tipo === "saindo" ? fase.direcao : undefined}
      data-entrando={fase?.tipo === "entrando" ? fase.direcao : undefined}
      aria-roledescription="carrossel"
      aria-label="Destaques da entrada"
    >
      <p className="palavra" aria-hidden="true">
        {cena.palavra}
      </p>
      <div className="flutuantes" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="palco-grade">
        <div className="palco-texto">
          <p className="cena-indice">
            {atual} <span>/ {total}</span>
          </p>
          <p className="olho">{cena.olho}</p>
          <h1>{cena.titulo}</h1>
          <p>{cena.texto}</p>
          <div className="palco-acoes">
            <Link className="botao ouro" to={`/catalogo/${cena.categoriaSlug}`}>
              Ver peças
            </Link>
            <WhatsAppLink origem="cena" mensagem={mensagem} className="botao linha">
              Consultar no WhatsApp
            </WhatsAppLink>
          </div>
        </div>
        <figure className={`palco-foto ${cena.enquadramento}`}>
          <img src={cena.imagem} alt={cena.alt} draggable="false" />
        </figure>
      </div>
      <div className="palco-controles">
        <button type="button" className="seta" onClick={() => irPara(indice - 1)}>
          Anterior
        </button>
        <div className="pontos" role="tablist" aria-label="Cenas">
          {cenas.map((item, posicao) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              className={posicao === indice ? "ativo" : ""}
              aria-label={item.titulo}
              aria-selected={posicao === indice}
              onClick={() => irPara(posicao)}
            />
          ))}
        </div>
        <button type="button" className="seta" onClick={() => irPara(indice + 1)}>
          Próxima
        </button>
      </div>
      <p className="cena-dica">Role, arraste ou use as setas para mudar a cena.</p>
      <a className="cena-descer" href="#colecoes">
        Ver o catálogo
      </a>
    </section>
  );
}
