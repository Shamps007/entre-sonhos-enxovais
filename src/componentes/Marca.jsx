import { Link } from "react-router-dom";

export function Marca() {
  return (
    <Link to="/" className="marca" aria-label="Entre Sonhos, página inicial">
      <img
        className="marca-logo"
        src="/assets/fotos/marca/logo-marca.png"
        alt=""
        width="64"
        height="64"
      />
      <span>
        <img className="marca-nome" src="/assets/fotos/marca/nome-entre-sonhos.png" alt="" />
        <small>Seu descanso começa aqui</small>
      </span>
    </Link>
  );
}
