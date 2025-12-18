import ItemCount from "./ItemCount";
import { Link } from "react-router-dom";

function ItemDetail({ item }) {
  return (
    <section className="card">
      <h2 className="title" style={{ marginBottom: 0 }}>{item.title}</h2>
      <p className="subtitle" style={{ marginTop: 6 }}>{item.description}</p>

      <div className="row">
        <span className="price">${item.price}</span>
        <span className="muted">Stock: {item.stock}</span>
        <span className="muted">Categoría: {item.category}</span>
      </div>

      <div className="row" style={{ marginTop: 8 }}>
        <ItemCount stock={item.stock} initial={1} />
        <Link className="btn secondary" to="/">
          Volver al catálogo
        </Link>
      </div>
    </section>
  );
}

export default ItemDetail;
