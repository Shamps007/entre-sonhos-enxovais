import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bed,
  Columns,
  Dress,
  Moon,
  PicnicTable,
  Stack,
  TShirt,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { categorias, pecas } from "../dados/catalogo.js";
import { loja } from "../dados/loja.js";
import { WhatsAppLink } from "../whatsapp.jsx";
import { CenaAbertura } from "../componentes/CenaAbertura.jsx";

const atalhos = [
  { nome: "Jogos de cama", para: "/catalogo/roupas-de-cama", Icone: Bed },
  { nome: "Cobre leitos", para: "/catalogo?q=cobre+leito", Icone: Stack },
  { nome: "Pijamas", para: "/catalogo/pijama-suedini", Icone: TShirt },
  { nome: "Baby dolls", para: "/catalogo?q=baby+doll", Icone: Dress },
  { nome: "Toalhas de mesa", para: "/catalogo/toalha-de-mesa", Icone: PicnicTable },
  { nome: "Cortinas Black Out", para: "/catalogo/cortina-black-out-70-vedacao", Icone: Columns },
];

const destaques = [
  {
    titulo: "Jogos de Cama",
    texto: "Lençóis com fronhas estampadas.",
    para: "/catalogo/roupas-de-cama",
    foto: "/assets/fotos/produtos/roupas-de-cama/lencol-bege-com-fronha-geometrica.jpg",
  },
  {
    titulo: "Cobre Leitos",
    texto: "Cobre leitos em micro percal.",
    para: "/catalogo?q=cobre+leito",
    foto: "/assets/fotos/produtos/cobre-leito-micro-percal-150-fios/azul.jpg",
  },
  {
    titulo: "Pijamas",
    texto: "Conjuntos de blusa e short.",
    para: "/catalogo/pijama-suedini",
    foto: "/assets/fotos/produtos/pijama-suedini/cerejas-azul-marinho.jpg",
  },
];

export function Inicio() {
  return (
    <main>
      <CenaAbertura />
      <section className="atalhos" aria-label="Categorias">
        <div className="largura atalhos-grade">
          {atalhos.map(({ nome, para, Icone }) => (
            <Link key={nome} to={para}>
              <Icone size={28} />
              <span>{nome}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="destaques" id="colecoes">
        <div className="largura">
          <div className="secao-titulo">
            <Moon size={28} weight="fill" />
            <h2>
              Nossas Coleções <em>em Destaque</em>
            </h2>
            <p>Escolha a coleção e consulte cores, tamanhos e disponibilidade pelo WhatsApp.</p>
          </div>
          <ul className="destaques-grade">
            {destaques.map((item) => (
              <li key={item.titulo}>
                <Link to={item.para}>
                  <img src={item.foto} alt={item.titulo} />
                  <span className="destaque-texto">
                    <strong>{item.titulo}</strong>
                    <small>{item.texto}</small>
                  </span>
                  <span className="destaque-seta" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="faixa-info" aria-label="Informações da loja">
        <div className="largura faixa-info-grade">
          <p>
            <strong>Envio</strong> Enviamos para todo o Brasil.
          </p>
          <p>
            <strong>Atendimento</strong> Cores e disponibilidade no WhatsApp.
          </p>
          <p>
            <strong>Catálogo</strong> {pecas.length} peças para consultar.
          </p>
          <p>
            <strong>Cama</strong> Solteiro, casal, queen e king.
          </p>
        </div>
      </section>
      <section className="vitrine-casa-loja">
        <div className="largura vitrine-casa-corpo">
          <img
            src="/assets/fotos/produtos/manta-flanel-poa/azul-marinho.jpg"
            alt="Manta flanel poá azul-marinho sobre a cama"
          />
          <div>
            <p className="hero-selo">Catálogo da loja</p>
            <h2>
              Peças para ver <em>com calma</em>
            </h2>
            <p>
              O catálogo reúne jogos de cama, cobre leitos, pijamas, baby dolls, cortinas e itens de
              mesa. Valores e disponibilidade são confirmados no atendimento.
            </p>
            <Link to="/catalogo" className="botao ouro">
              Ver o catálogo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="colecoes" id="pecas">
        <div className="largura">
          <h2>Todas as coleções</h2>
          <ul className="colecoes-lista">
            {categorias.map((categoria) => (
              <li key={categoria.slug}>
                <Link to={`/catalogo/${categoria.slug}`}>
                  <img src={categoria.produtos[0].foto} alt="" />
                  <span>{categoria.nome}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="chamada" id="contato">
        <div className="largura chamada-corpo">
          <div>
            <h2>Fale com a loja</h2>
            <p>Enviamos para todo o Brasil. O atendimento confirma o que está disponível.</p>
          </div>
          <div className="contato-lista">
            <WhatsAppLink origem="contato">WhatsApp {loja.whatsapp.exibicao}</WhatsAppLink>
            <WhatsAppLink origem="contato-reserva" numero={loja.whatsappReserva.numero}>
              Reserva {loja.whatsappReserva.exibicao}
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </main>
  );
}
