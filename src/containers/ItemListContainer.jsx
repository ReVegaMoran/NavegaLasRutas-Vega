import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../components/ItemList";
import { getProducts, getProductsByCategory } from "../data/asyncMock";

function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const request = categoryId
      ? getProductsByCategory(categoryId)
      : getProducts();

    request
      .then((res) => setItems(res))
      .finally(() => setLoading(false));
  }, [categoryId]);

  const title = categoryId ? `Categoría: ${categoryId}` : "Catálogo principal";

  return (
    <main className="container">
      <h2 className="title">{title}</h2>
      <p className="subtitle">Selecciona una categoría o entra al detalle de un producto.</p>

      {loading ? (
        <div className="loading">Cargando productos...</div>
      ) : (
        <ItemList items={items} />
      )}
    </main>
  );
}

export default ItemListContainer;
