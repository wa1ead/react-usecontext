import { useContext } from "react";
import { CartContext } from "./CartContext";

const productList = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Headphones", price: 200 },
];

function Products() {
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <h2>Products</h2>
      {productList.map((p) => (
        <div key={p.id}>
          {p.name} - ${p.price}
          <button onClick={() => addToCart(p)}>Add</button>
        </div>
      ))}
    </div>
  );
}

export default Products;
