import { Link } from "react-router";

export function Contatos() {
  return (
    <>
      <h1>Bem vindo a página contatos</h1>
      <Link to="/">Ir para Home</Link>
      <br />
      <Link to="/sobre">Ir para sobre</Link>
    </>
  );
}
