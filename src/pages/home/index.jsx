import { Link, useNavigate } from "react-router";

export function Home() {
  let navigate = useNavigate();

  function navegaPagina() {
    navigate("/contatos");
  }

  return (
    <div>
      <h1>Bem vindo a pagina Home!</h1>
      <Link to="/contatos">Ir para contatos</Link>
      <br />
      <Link to="/sobre">Ir para sobre</Link>

      <br />

      <button onClick={navegaPagina}>Ir para pagina Contatos</button>
    </div>
  );
}
