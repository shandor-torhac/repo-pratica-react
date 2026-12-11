// -> JSX < MISTURA DO HTML / XML

import { Oferta } from "./Oferta.jsx";
import { useState } from "react";

export default function App() {
  const [cupom, setCupom] = useState("PR1020");
  const [user, setUser] = useState("Visitante");

  function resgataCupom() {
    setCupom("CUPOM RESGATADO!");
  }

  return (
    <div>
      <h1>Olá, {user}, Bem vindo a Ofertas Online!</h1>

      {cupom && <h4>Cupom primeira compra é: {cupom}</h4>}

      <button onClick={resgataCupom}>Resgatar cupom</button>
      <button onClick={() => setUser("Shandor")}>Acessar</button>

      <hr />

      <Oferta
        titulo="Tenis Nike Air Max - 50% OFF"
        valor="R$1.500"
        descricao="Tenis Nike Air Max 90, com conforto e estilo"
        cupom={cupom}
      />

      <hr />

      <Oferta
        titulo="Meia Adidas 5 unid - 10% OFF"
        valor="R$30"
        descricao="Meia Adidas 5 unid, com conforto e estilo"
        cupom={cupom}
      />

      <hr />

      {cupom === "PR1020" ? (
        <strong>Cupom primeira compra: {cupom} </strong>
      ) : (
        <strong>Cupom disponível: {cupom} </strong>
      )}
    </div>
  );
}
