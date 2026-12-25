import { useState } from "react";
import ProductCard from "./components/ProductCard";
function App() {
  const [items, setItems] = useState(0);
  const [bill, setBill] = useState(0);
  const [selected, setSelected] = useState([]);
  const [maxi,setMaxi] = useState([]);
  const addToCart = (price) => {
    setItems(items+1);
    setBill(bill+price);
  }
  const checked = (product) => {
    setSelected((prev) => [...prev, product]);
    setMaxi((prev) =>[...prev,product.rating])
  }
  const maxRating = Math.max(...maxi);
  const products = [
    {
      id: 1,
      image: "https://placehold.co/300x200?text=Laptop",
      name: "Laptop",
      price: 55000,
      rating: 4.5
    },
    {
      id: 2,
      image: "https://placehold.co/300x200?text=Mobile",
      name: "Smartphone",
      price: 25000,
      rating: 4.2
    },
    {
      id: 3,
      image: "https://placehold.co/300x200?text=Headphones",
      name: "Headphones",
      price: 2000,
      rating: 4.7
    },
    {
      id: 4,
      image: "https://placehold.co/300x200?text=Watch",
      name: "Smart Watch",
      price: 3500,
      rating: 4.0
    }
  ];
  return (
    <div>
      <h1>Product Catalogue</h1>
      <div className="product-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            rating={product.rating}
            checked={() => {
              checked(product)
            }}
          addToCart={() => {
            addToCart(product.price)
          }}

          />
        ))}
      </div>
      {selected.length > 3 && (
        <p style={{ color: "red" }}>
          You cannot select more than 3 products!
        </p>
      )}
      <div>
        {selected.map((p) => (
          <div key={p.id}>
            {p.name}
          </div>
        ))}
        <h2>Highest Rating: {maxi.length > 0 ? maxRating : "N/A"}</h2>
      </div>
      <h2>Total Items in Cart: {items}</h2>
      <h2>Total Bill: {bill}</h2>
    </div>
  );
}

export default App;
