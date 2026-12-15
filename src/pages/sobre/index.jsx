import { Link } from "react-router";

export function Sobre() {
  return (
    <>
      <h1>Bem vindo a página sobre</h1>
      <Link to="/contatos">Ir para Contatos</Link>
      <br />
      <Link to="/">Ir para Home</Link>
    </>
  );
}
