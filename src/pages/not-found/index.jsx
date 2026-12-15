import { Link } from "react-router";

export function NotFound() {
  return (
    <div>
      <h1>Pagina não encontrada!</h1>
      <Link to="/contatos">Ir para contatos</Link>
      <br />
      <Link to="/sobre">Ir para sobre</Link>
      <br />
      <Link to="/">Ir para home</Link>
    </div>
  );
}
