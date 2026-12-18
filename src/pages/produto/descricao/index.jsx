import { useParams } from "react-router";

export function Descricao() {
  const { id } = useParams();

  return (
    <div>
      <h3>Descrição do produto {id}</h3>
    </div>
  );
}
