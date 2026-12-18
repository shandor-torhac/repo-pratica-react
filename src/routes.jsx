import { BrowserRouter, Routes, Route } from "react-router";
import { Home } from "./pages/home";
import { Contatos } from "./pages/contatos";
import { Sobre } from "./pages/sobre";
import { NotFound } from "./pages/not-found";
import { Produto } from "./pages/produto";

export function RoutesApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contatos" element={<Contatos />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/produto/:id" element={<Produto />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
