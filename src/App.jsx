// -> JSX < MISTURA DO HTML / XML

import { useState } from "react";

export default function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");

  function cadastrar(event) {
    event.preventDefault();

    console.log({
      nome,
      email,
      idade,
    });
  }

  return (
    <div>
      <h1>Olá, Bem vindo a Ofertas Online!</h1>

      <form onSubmit={cadastrar}>
        <label>Nome completo:</label>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          type="text"
          placeholder="Digite nome completo"
        />{" "}
        <br></br>
        <label>Email:</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          placeholder="Digite email..."
        />{" "}
        <br></br>
        <label>Idade:</label>
        <input
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
          type="text"
          placeholder="Digite sua idade"
        />{" "}
        <br></br>
        <button type="submit" onClick={cadastrar}>
          Cadastrar
        </button>
      </form>

      <br />
      <hr />

      <h3>Usuários cadastrados</h3>
      <b>Nome: {nome}</b>
      <br />
      <b>Email: {email}</b>
      <br />
      <b>Idade: {idade}</b>
    </div>
  );
}
