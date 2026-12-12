// -> JSX < MISTURA DO HTML / XML

import { useEffect, useState } from "react";

export default function ListaCompras() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    const lista = localStorage.getItem("lista");

    if (lista) {
      setLista(JSON.parse(lista));
    }
  }, []);

  function adicionarItem(formData) {
    const item = formData.get("item");

    setLista([...lista, item]);
    localStorage.setItem("lista", JSON.stringify([...lista, item]));
  }

  return (
    <div>
      <br />

      <form action={adicionarItem}>
        <label>Novo item:</label>
        <input
          type="text"
          name="item"
          placeholder="Digite o item da lista..."
        />

        <button type="submit">Adicionar</button>
      </form>

      <br />
      <br />
      <hr />

      <h4>Itens</h4>

      <ul>
        {lista.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
