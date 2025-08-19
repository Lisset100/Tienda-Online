import { useEffect, useState } from "react";
import Cart from "./components/Cart";
import ProductDetail from "./components/ProductDetail";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || p.category === category)
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Tienda Liss Ropa y accesorios</h1>

      {/* Barra de búsqueda */}
      <input
        type="text"
        placeholder="Buscar producto..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filtro por categoría */}
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Todas</option>
        <option value="men's clothing">Ropa hombre</option>
        <option value="women's clothing">Ropa mujer</option>
        <option value="jewelery">Joyería</option>
        <option value="electronics">Electrónica</option>
      </select>

      {/* Carrito */}
      <Cart cart={cart} removeFromCart={removeFromCart} />

      {/* Vista detalle o lista */}
      {selectedProduct ? (
        <ProductDetail
          product={selectedProduct}
          goBack={() => setSelectedProduct(null)}
          addToCart={addToCart}
        />
      ) : (
        <ProductList
          products={filteredProducts}
          onSelect={setSelectedProduct}
          addToCart={addToCart}
        />
      )}
    </div>
  );
}

export default App;