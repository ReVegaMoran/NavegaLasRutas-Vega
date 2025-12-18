function CartWidget() {
  const itemsInCart = 1;

  return (
    <button className="cart-button" aria-label="Carrito">
      🛒 <span className="cart-badge">{itemsInCart}</span>
    </button>
  );
}

export default CartWidget;
