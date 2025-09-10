import { CartProvider } from "./CartContext";
import Products from "./Products";
import Cart from "./Cart";

function App() {
  return (
    <CartProvider>
      <h1>🛒 Shopping Cart</h1>
      <Products />
      <Cart />
    </CartProvider>
  );
}

export default App;
