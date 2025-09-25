import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";

import Sobre from "./pages/Sobre";
import Home from "./pages/Home";
import Contato from "./pages/Contato";
import ProdutoDetalhe from "./pages/ProdutoDetalhe";
import Produtos from "./pages/Produtos";

import './App.css';

function App() {
  return(
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/produtos" element={<Produtos />}/>
        <Route path="/produtos/:id" element={<ProdutoDetalhe />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;