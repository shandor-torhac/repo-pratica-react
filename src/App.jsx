// -> JSX < MISTURA DO HTML / XML

import { useEffect, useState } from "react";
import "./style.css";

export default function App() {
  const [nutri, setNutri] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    function loadApi() {
      let url = "https://sujeitoprogramador.com/rn-api/?api=posts";

      fetch(url)
        .then((result) => result.json())
        .then((data) => {
          setNutri(data);
          setLoading(false);
        })
        .catch((event) => console.log(event));
    }

    loadApi();
  }, []);

  return (
    <div className="container">
      <header>
        <strong>React Nutri</strong>
      </header>

      {loading && <p>Carregando dados...</p>}

      {!loading &&
        nutri.map((item, index) => (
          <article key={index} className="post">
            <strong>{item.titulo}</strong>

            <img src={item.capa} alt={item.titulo} className="capa" />
            <p>{item.subtitulo}</p>
          </article>
        ))}
    </div>
  );
}
