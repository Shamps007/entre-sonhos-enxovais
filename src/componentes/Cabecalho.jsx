import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  CaretDown,
  ChatCircle,
  Truck,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { categorias } from "../dados/catalogo.js";
import { useOrcamento } from "../orcamento.jsx";
import { WhatsAppLink } from "../whatsapp.jsx";
import { Marca } from "./Marca.jsx";

export function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { total, abrir } = useOrcamento();
  const fechar = () => setMenuAberto(false);

  return (
    <header className="topo">
      <div className="faixa">
        <div className="largura faixa-corpo">
          <span>
            <Truck size={15} weight="bold" /> Enviamos para todo o Brasil
          </span>
          <span>
            <ChatCircle size={15} weight="bold" /> Atendimento pelo WhatsApp
          </span>
          <span>Valores confirmados no atendimento</span>
        </div>
      </div>
      <div className="largura barra">
        <Marca />
        <nav id="menu" className={menuAberto ? "aberto" : ""} aria-label="Principal">
          <NavLink to="/" end onClick={fechar}>
            Início
          </NavLink>
          <details
            onBlur={(evento) => {
              if (!evento.currentTarget.contains(evento.relatedTarget)) {
                evento.currentTarget.open = false;
              }
            }}
          >
            <summary>
              Coleções <CaretDown size={12} weight="bold" />
            </summary>
            <div className="submenu">
              {categorias.map((categoria) => (
                <NavLink
                  key={categoria.slug}
                  to={`/catalogo/${categoria.slug}`}
                  onClick={fechar}
                >
                  {categoria.nome}
                </NavLink>
              ))}
            </div>
          </details>
          <NavLink to="/catalogo" onClick={fechar}>
            Produtos
          </NavLink>
          <a href="/#contato" onClick={fechar}>
            Contato
          </a>
          <button
            type="button"
            className="menu-orcamento"
            onClick={() => {
              abrir();
              fechar();
            }}
          >
            Orçamento{total > 0 ? ` (${total})` : ""}
          </button>
          <WhatsAppLink origem="header-menu" className="menu-whatsapp" onClick={fechar}>
            WhatsApp
          </WhatsAppLink>
        </nav>
        <div className="topo-acoes">
          <button type="button" className="topo-orcamento" onClick={abrir}>
            Orçamento{total > 0 ? ` (${total})` : ""}
          </button>
          <WhatsAppLink origem="header" className="botao ouro topo-whatsapp">
            <WhatsappLogo size={18} weight="fill" /> WhatsApp
          </WhatsAppLink>
          <button
            type="button"
            className="menu-botao"
            aria-expanded={menuAberto}
            aria-controls="menu"
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            {menuAberto ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
