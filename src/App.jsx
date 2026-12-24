import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { WhatsappLogo } from "@phosphor-icons/react";
import { categorias } from "./dados/catalogo.js";
import { pecaPorSlug } from "./dados/catalogo.js";
import { loja } from "./dados/loja.js";
import { OrcamentoProvider } from "./orcamento.jsx";
import { WhatsAppLink } from "./whatsapp.jsx";
import { Cabecalho } from "./componentes/Cabecalho.jsx";
import { Rodape } from "./componentes/Rodape.jsx";
import { Inicio } from "./paginas/Inicio.jsx";
import { Catalogo } from "./paginas/Catalogo.jsx";
import { Produto } from "./paginas/Produto.jsx";
import { NaoEncontrada } from "./paginas/NaoEncontrada.jsx";

function TituloERolagem() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname === "/" || pathname === "/contato") {
      document.title = `${loja.nome} | Seu descanso começa aqui`;
    } else if (pathname === "/catalogo") {
      document.title = `Catálogo | ${loja.nome}`;
    } else if (pathname.startsWith("/catalogo/")) {
      const slug = pathname.slice("/catalogo/".length);
      const categoria = categorias.find((item) => item.slug === slug);
      document.title = `${categoria?.nome ?? "Página não encontrada"} | ${loja.nome}`;
    } else if (pathname.startsWith("/produto/")) {
      const peca = pecaPorSlug(pathname.slice("/produto/".length));
      document.title = peca
        ? `${peca.produto.nome}, ${peca.categoria.nome} | ${loja.nome}`
        : `Página não encontrada | ${loja.nome}`;
    } else {
      document.title = `Página não encontrada | ${loja.nome}`;
    }
  }, [pathname]);

  useEffect(() => {
    const alvo = hash ? hash.slice(1) : pathname === "/contato" ? "contato" : null;
    if (!alvo) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const ir = () => document.getElementById(alvo)?.scrollIntoView();
    ir();
    const tempo = window.setTimeout(ir, 400);
    window.addEventListener("load", ir);
    return () => {
      window.clearTimeout(tempo);
      window.removeEventListener("load", ir);
    };
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <OrcamentoProvider>
      <TituloERolagem />
      <Cabecalho />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/contato" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/catalogo/:categoria" element={<Catalogo />} />
        <Route path="/produto/:slug" element={<Produto />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
      <Rodape />
      <WhatsAppLink origem="flutuante" className="flutuante" rotulo="Falar pelo WhatsApp">
        <WhatsappLogo size={30} weight="fill" />
      </WhatsAppLink>
    </OrcamentoProvider>
  );
}
