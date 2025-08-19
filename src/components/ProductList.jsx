import ProductCard from "./ProductCard";

function ProductList({ products, onSelect, addToCart }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onSelect={() => onSelect(p)}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;