import "./homepage.css";
import { useEffect, useState } from "react";
import { HomeDetails } from "./homedetails";
import axios from "axios";
import { Header } from "../../components/header";
import { useSearchParams } from "react-router";

export function HomePage({ cart }) {
  const [products, setproduct] = useState([]);
  let [params] = useSearchParams();
  let you = params.get("search") || "";

  useEffect(() => {
    let fetchProduct = async () => {
      let product = await axios.get("/api/products");
      setproduct(product.data);
    };
    fetchProduct();
  }, []);

  let filteredproducts = products.filter((product) => {
    return product.name.toLowerCase().includes(you.toLowerCase());
  });
  return (
    <>
      <Header cart={cart} />
      <link
        rel="shortcut icon"
        href="home-favicon.png"
        type="image/x-icon"
      />
      <div className="home-page">
        <div className="products-grid">
          {filteredproducts.map((product) => {
            return <HomeDetails product={product} />;
          })}
        </div>
      </div>
    </>
  );
}
