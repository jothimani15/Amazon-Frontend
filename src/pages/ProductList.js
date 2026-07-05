import { useEffect, useState } from "react";
import api from "../services/api";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";
import SortProducts from "../components/SortProducts";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = Number(localStorage.getItem("userId"));

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await api.get("/products");

      setProducts(res.data);
    } catch (err) {
      console.error("Error loading products:", err);
    } finally {
      setLoading(false);
    }
  };

  const searchProducts = async (keyword) => {
    try {
      setLoading(true);

      if (!keyword.trim()) {
        fetchProducts();
        return;
      }

      const res = await api.get(`/products/search?keyword=${keyword}`);

      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsByCategory = async (category) => {
    try {
      setLoading(true);

      if (category === "") {
        fetchProducts();
        return;
      }

      const res = await api.get(`/products/category/${category}`);

      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId) => {
    try {
      if (!userId) {
        alert("Please login first.");
        return;
      }

      await api.post(
        `/cart/add?userId=${userId}&productId=${productId}&quantity=1`
      );

      alert("Product added to cart!");
    } catch (err) {
      console.error(err);
      alert("Failed to add product.");
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      <HeroBanner />

      <div style={{ padding: "20px" }}>
        <h2>Products</h2>

        <SearchBar onSearch={searchProducts} />

        <CategoryFilter
          onSelect={(category) => fetchProductsByCategory(category)}
        />

        <SortProducts setProducts={setProducts} />

        {products.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
            }}
          >
            <h3>No Products Found</h3>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductList;