import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "../components/ItemDetail";
import { getProductById } from "../data/asyncMock";

function ItemDetailContainer() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProductById(itemId)
      .then((res) => setItem(res))
      .finally(() => setLoading(false));
  }, [itemId]);

  return (
    <main className="container">
      <h2 className="title">Detalle</h2>
      <p className="subtitle">Vista con información del producto y un contador (demo).</p>

      {loading ? (
        <div className="loading">Cargando detalle...</div>
      ) : item ? (
        <ItemDetail item={item} />
      ) : (
        <div className="loading">No se encontró el producto.</div>
      )}
    </main>
  );
}

export default ItemDetailContainer;
