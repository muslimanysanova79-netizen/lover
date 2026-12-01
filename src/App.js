import { useState } from "react";
import "./App.css";
import Header from "./components/header/header.jsx";
import HomePage from "./pages/home-page/home-page.jsx";
import Card from "./components/card/card.jsx";
import { Route, Routes } from "react-router-dom";
import CartPage from "./pages/cart-page/cart-page.jsx";
import DetailPage from "./pages/detail-page/detail-page.jsx";

function App() {
  const [cart, setCart] = useState([])
  function AddToCard(item, count) {
    const inCart = Card.find((i) => i.id === item.id)
    if (inCart) {
      setCart(cart.map(i => i.id === item.id ? { ...i, count: i.count + count } : i))
    } else {
      setCart([...cart, { ...item, count: count }])
    }
  }
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path='/' element={ <HomePage /> } />
        <Route path='/detail/:id' element={<DetailPage addToCart={AddToCard} />} />
        <Route path="/cart" element={<CartPage cart={cart}/>}/>
      </Routes>
    </div>
  );
}

export default App;