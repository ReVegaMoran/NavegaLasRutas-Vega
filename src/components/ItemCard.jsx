import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <article className="card">
      <div>
        <h3>{item.title}</h3>
        <p className="muted">Categoría: {item.category}</p>
      </div>

      <div className="row">
        <span className="price">${item.price}</span>
        <span className="muted">Stock: {item.stock}</span>
      </div>

      <Link className="btn" to={`/item/${item.id}`}>
        Ver detalle
      </Link>
    </article>
  );
}

export default ItemCard;
