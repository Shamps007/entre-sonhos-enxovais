import { Link } from "react-router-dom";
import { loja } from "../dados/loja.js";
import { WhatsAppLink } from "../whatsapp.jsx";
import { Marca } from "./Marca.jsx";

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="largura rodape-grade">
        <div>
          <Marca />
          <p>Valores, tamanhos e disponibilidade são confirmados no atendimento.</p>
        </div>
        <div>
          <h2>Fale conosco</h2>
          <Link to="/">Início</Link>
          <Link to="/catalogo">Catálogo</Link>
          <a href="/#contato">Contato</a>
          <WhatsAppLink origem="rodape">WhatsApp {loja.whatsapp.exibicao}</WhatsAppLink>
          <WhatsAppLink origem="rodape-reserva" numero={loja.whatsappReserva.numero}>
            WhatsApp reserva {loja.whatsappReserva.exibicao}
          </WhatsAppLink>
          <a href={`mailto:${loja.email}`}>{loja.email}</a>
          <a href={loja.instagram.url} target="_blank" rel="noopener noreferrer">
            {loja.instagram.rotulo}
          </a>
        </div>
      </div>
    </footer>
  );
}
