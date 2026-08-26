import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Shop from "./pages/shop";
import Products from "./pages/products";
import Fertlizer from "./pages/Fertlizer";
import Guide from "./pages/Guide";
import Peperomia from "./pages/peperomia";
import Mypage from "./pages/Mypage";



function App() {

  return (
    <BrowserRouter>
      <div className="topnav">
        <nav>
          <Link to="/">Shop</Link>
          <Link to="/products">Products</Link>
          <Link to="/fertlizer">Fertlizer</Link>
          <Link to="/guide">Guide</Link>
          <Link to="/peperomia">Peperomia</Link>
          <Link to="/Mypage">my</Link>
        </nav>
      </div>



      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/products" element={<Products/>} />
        <Route path="/fertlizer" element={<Fertlizer />} />
        <Route path="/guide" element={<Guide />} />
        <Route path="/peperomia" element={<Peperomia />} />
        <Route path="/Mypage" element={<Mypage />} />
      </Routes>
    </BrowserRouter>
  );

}


export default App;
