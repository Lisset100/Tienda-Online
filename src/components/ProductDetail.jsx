function ProductDetail({ product, goBack, addToCart }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={goBack}>⬅ Volver</button>
      <h2>{product.title}</h2>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "200px", objectFit: "contain" }}
      />
      <p>{product.description}</p>
      <p>Precio: ${product.price}</p>
      <p>Rating: {product.rating?.rate} ⭐ ({product.rating?.count} reseñas)</p>
      <button onClick={() => addToCart(product)}>Agregar al carrito</button>
    </div>
  );
}

export default ProductDetail;