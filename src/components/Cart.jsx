function Cart({ cart, removeFromCart }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Carrito ({cart.length})</h3>
      <ul>
        {cart.map((item, i) => (
          <li key={i}>
            {item.title} - ${item.price}
            <button onClick={() => removeFromCart(item.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Cart;