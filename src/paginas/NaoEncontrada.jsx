import { Link } from "react-router-dom";

export function NaoEncontrada() {
  return (
    <main className="largura vazio">
      <h1>Página não encontrada</h1>
      <p>Esta peça ou página não existe mais.</p>
      <Link className="botao contorno" to="/catalogo">
        Ver catálogo
      </Link>
    </main>
  );
}
