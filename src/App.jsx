import React, { useState } from "react";
import Topo from "./Components/Topo";
import Produtos from "./Components/Produtos";
import Beneficios from "./Components/Beneficios";
import Chamada from "./Components/Chamada";
import Footer from "./Components/Footer";
import DadosProdutos from "./Components/DadosProdutos";
import Slideshow from "./Components/slideshow";
import "./App.css";

 function App() {
const [products, setProducts] = useState(DadosProdutos);


  return (
    <div className="container">
      <Topo />
      <Produtos
        products={products} 
      />
      <Beneficios />
      <Slideshow/>
      <Chamada />
      <Footer />
    </div>
  );
}
export default App