function ProductCard({ product, onSelect, addToCart }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        textAlign: "center",
        background: "#f9f9f9",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "100px", height: "100px", objectFit: "contain" }}
      />
      <h4>{product.title}</h4>
      <p>${product.price}</p>
      <p style={{ fontSize: "12px", color: "gray" }}>{product.category}</p>
      <button onClick={onSelect}>Ver detalle</button>
      <button onClick={() => addToCart(product)}>Agregar al carrito</button>
    </div>
  );
}

export default ProductCard;