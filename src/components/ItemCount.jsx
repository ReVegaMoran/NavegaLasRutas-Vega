import { useState } from "react";

function ItemCount({ stock, initial }) {
  const [count, setCount] = useState(initial);

  const add = () => {
    if (count < stock) setCount(count + 1);
  };

  const subtract = () => {
    if (count > 1) setCount(count - 1);
  };

  const onAdd = () => {
    alert(`Agregaste ${count} unidad(es) (demo).`);
  };

  return (
    <div>
      <div className="counter">
        <button onClick={subtract}>-</button>
        <span>{count}</span>
        <button onClick={add}>+</button>
      </div>

      <button className="btn" style={{ marginTop: 10, width: "100%" }} onClick={onAdd}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;
