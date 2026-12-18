import { BrowserRouter, Routes, Route } from "react-router";
import { Home } from "./pages/home";
import { Contatos } from "./pages/contatos";
import { Sobre } from "./pages/sobre";
import { NotFound } from "./pages/not-found";
import { Produto } from "./pages/produto";
import { Descricao } from "./pages/produto/descricao/index";
import { Avaliacao } from "./pages/produto/avaliacao/index";

export function RoutesApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contatos" element={<Contatos />} />
        <Route path="/sobre" element={<Sobre />} />

        <Route path="/produto/:id" element={<Produto />}>
          <Route index element={<Descricao />} />
          <Route path="avaliacao" element={<Avaliacao />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
