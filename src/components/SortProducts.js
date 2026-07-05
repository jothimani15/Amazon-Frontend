import api from "../services/api";

function SortProducts({ setProducts }) {

  const sortByPriceAsc = async () => {
    const res = await api.get("/products/sort/priceAsc");
    setProducts(res.data);
  };

  const sortByPriceDesc = async () => {
    const res = await api.get("/products/sort/priceDesc");
    setProducts(res.data);
  };

  const sortByNameAsc = async () => {
    const res = await api.get("/products/sort/nameAsc");
    setProducts(res.data);
  };

  const sortByNameDesc = async () => {
    const res = await api.get("/products/sort/nameDesc");
    setProducts(res.data);
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      <h4>Sort Products</h4>

      <button onClick={sortByPriceAsc}>Price ↑</button>
      <button onClick={sortByPriceDesc}>Price ↓</button>
      <button onClick={sortByNameAsc}>Name A-Z</button>
      <button onClick={sortByNameDesc}>Name Z-A</button>
    </div>
  );
}

export default SortProducts;