import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./Navbar";
import Home from "./Home";
import Products from "./Products";
import AddProduct from "./AddProduct";
import About from "./About";
import Contact from "./Contact";

function App() {

  const [items, setItems] = useState([
    { id: 1, name: "iPhone 17 Pro Max", price: 149900, image: "https://m.media-amazon.com/images/I/71MXmswILHL._SL1500_.jpg" },
     { id: 2, name: "Samsung Gallaxy S25 Ultra", price: 155000, image: "https://m.media-amazon.com/images/I/71T10gT0BSL._SX679_.jpg" },
    { id: 3, name: "Redmi Note 15 pro", price: 38000, image: "https://m.media-amazon.com/images/I/81FX4p5Ay4L._SX679_.jpg" },
    { id: 4, name: " DSC Cricket Bat", price: 2500, image: "https://m.media-amazon.com/images/I/51ztZgce1cL._SX679_.jpg" },
    { id: 5, name: " Nivia Football", price: 1200, image: "https://m.media-amazon.com/images/I/81JevpyZq8L._SX679_.jpg" },
    { id: 6, name: "Badminton", price: 1800, image: "https://m.media-amazon.com/images/I/71DislF5U8L._SX679_.jpg" },
    { id: 7, name: "Mixer", price: 3500, image: "https://m.media-amazon.com/images/I/71mL2bdyRdL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 8, name: "Kettle", price: 1500, image: "https://m.media-amazon.com/images/I/61G2USexrDL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 9, name: "Lamp", price: 900, image: "https://m.media-amazon.com/images/I/71viPwTebtL._SX425_.jpg" },
    { id: 10, name: "Airpods pro 3", price: 2200, image: "https://m.media-amazon.com/images/I/61nFKgi0qPL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 11, name: " Men's Watch", price: 4000, image: "https://m.media-amazon.com/images/I/816eXKgDfIL._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 12, name: "Power Bank", price: 1800, image: "https://m.media-amazon.com/images/I/71lBjgE4DwL._AC_UY327_FMwebp_QL65_.jpg" },
    { id: 11, name: "Messi T-shirts", price: 800, image: "https://m.media-amazon.com/images/I/81nPp+APV4L._SX679_.jpg" },
    { id: 12, name: "DELL Laptop", price: 1800, image: "https://m.media-amazon.com/images/I/61LOOMpEgxL._AC_UY327_FMwebp_QL65_.jpg" }
  ]);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products items={items} setItems={setItems} />} />
        <Route path="/add" element={<AddProduct items={items} setItems={setItems} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
