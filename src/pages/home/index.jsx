import { Link } from "react-router";

export function Home() {
  return (
    <div>
      <h1>Bem vindo a pagina Home!</h1>
      <Link to="/contatos">Ir para contatos</Link>
      <br />
      <Link to="/sobre">Ir para sobre</Link>
    </div>
  );
}
