import { loja, mensagemGeral } from "./dados/loja.js";

export function WhatsAppLink({
  origem,
  mensagem = mensagemGeral,
  numero = loja.whatsapp.numero,
  className,
  rotulo,
  onClick,
  children,
}) {
  return (
    <a
      className={className}
      aria-label={rotulo}
      href={`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.dataLayer ??= [];
        window.dataLayer.push({ event: "whatsapp_click", origem });
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
