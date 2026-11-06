import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from "react-router-dom";
import "./App.css";

// REALISTIC IMAGE DATA
const shops = [
  {
    id: 1,
    name: "Shree Krishna Grocery",
    category: "Grocery",
    distance: "0.5 km",
    rating: "4.8",
    time: "15-20 min",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Fresh Mart",
    category: "Grocery",
    distance: "0.8 km",
    rating: "4.6",
    time: "20-25 min",
    image: "https://images.unsplash.com/photo-1543168256-418811576931?w=700&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Health Plus Pharmacy",
    category: "Pharmacy",
    distance: "0.3 km",
    rating: "4.9",
    time: "10-15 min",
    image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=700&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "City Medical Store",
    category: "Pharmacy",
    distance: "1 km",
    rating: "4.5",
    time: "15-20 min",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=700&auto=format&fit=crop"
  }
];

const products = [
  {
    id: 1,
    name: "Fresh Farm Vegetables",
    price: 60,
    shop: "Shree Krishna Grocery",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Fresh Milk",
    price: 32,
    shop: "Fresh Mart",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Basmati Rice",
    price: 120,
    shop: "Shree Krishna Grocery",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Fresh Bakery Bread",
    price: 45,
    shop: "Fresh Mart",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Red Apples",
    price: 140,
    shop: "Fresh Mart",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Cooking Oil",
    price: 150,
    shop: "Shree Krishna Grocery",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop"
  }
];

// NAVBAR
function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Local<span>Loop</span><small>.</small>
      </Link>

      <div className="nav-location">
        <span>DELIVERING TO</span>
        <strong>📍 Hanuman Nagar</strong>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shops">Explore</Link>
        <Link to="/orders">My Orders</Link>
        <Link to="/login">Login</Link>
        <Link to="/cart" className="nav-cart">
          Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

// SHOP CARD
function ShopCard({ shop }) {
  return (
    <Link to="/shops" className="shop-card">
      <div className="shop-image-wrap">
        <img src={shop.image} alt={shop.name} />
        <span className="shop-category">{shop.category}</span>
      </div>

      <div className="shop-card-content">
        <h3>{shop.name}</h3>
        <div className="shop-meta">
          <span>★ {shop.rating}</span>
          <span>{shop.distance} away</span>
        </div>
        <div className="delivery-info">
          <span>Delivery in {shop.time}</span>
          <span>›</span>
        </div>
      </div>
    </Link>
  );
}

// PRODUCT CARD
function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-details">
        <p className="product-shop">{product.shop}</p>
        <h3>{product.name}</h3>

        <div className="product-bottom">
          <strong>₹{product.price}</strong>
          <button onClick={() => addToCart(product)}>
            ADD +
          </button>
        </div>
      </div>
    </div>
  );
}

// HOME PAGE
function Home({ addToCart }) {
  const [search, setSearch] = useState("");

  const filteredShops = shops.filter(shop =>
    shop.name.toLowerCase().includes(search.toLowerCase()) ||
    shop.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">YOUR NEIGHBOURHOOD MARKETPLACE</span>

          <h1>
            Everything local.
            <br />
            <span>Just a few minutes away.</span>
          </h1>

          <p>
            Shop from trusted neighbourhood stores.
            Get your daily essentials delivered to your doorstep
            while supporting local businesses.
          </p>

          <div className="hero-search">
            <span>📍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search for nearby shops..."
            />
            <Link to="/shops">Explore Shops</Link>
          </div>

          <div className="hero-points">
            <span>✓ Nearby stores</span>
            <span>✓ Quick delivery</span>
            <span>✓ Support local</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&auto=format&fit=crop"
            alt="Fresh grocery produce"
          />
          <div className="floating-note">
            <strong>Shop Local, Shop Fresh</strong>
            <span>Your neighbourhood, one marketplace.</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT DO YOU NEED?</span>
            <h2>Explore Categories</h2>
          </div>
        </div>

        <div className="category-grid">
          <Link to="/shops" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop"
              alt="Groceries"
            />
            <div><h3>Groceries</h3><p>Daily essentials</p></div>
          </Link>

          <Link to="/shops" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1576602976047-174e57a47881?w=500&auto=format&fit=crop"
              alt="Pharmacy"
            />
            <div><h3>Pharmacy</h3><p>Healthcare essentials</p></div>
          </Link>

          <Link to="/shops" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop"
              alt="Vegetables"
            />
            <div><h3>Vegetables</h3><p>Fresh produce</p></div>
          </Link>

          <Link to="/shops" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&auto=format&fit=crop"
              alt="Dairy"
            />
            <div><h3>Dairy</h3><p>Milk and dairy</p></div>
          </Link>
        </div>
      </section>

      <section className="section light-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CLOSE TO YOUR LOCATION</span>
            <h2>Shops Around You</h2>
            <p>Discover trusted stores in your neighbourhood.</p>
          </div>
          <Link to="/shops" className="view-all">View all shops →</Link>
        </div>

        <div className="shop-grid">
          {filteredShops.map(shop => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>

        {filteredShops.length === 0 && (
          <p>No shops found matching your search.</p>
        )}
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">POPULAR IN YOUR AREA</span>
            <h2>Everyday Essentials</h2>
            <p>Products from your nearby local shops.</p>
          </div>
        </div>

        <div className="product-grid">
          {products.slice(0, 4).map(product => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>

      <section className="local-banner">
        <div>
          <span className="eyebrow">MADE FOR YOUR NEIGHBOURHOOD</span>
          <h2>Good things happen when you shop local.</h2>
          <p>
            Helping local shops reach more customers,
            one order at a time.
          </p>
          <Link to="/shops">Start Exploring →</Link>
        </div>
      </section>
    </>
  );
}

// SHOPS PAGE
function Shops({ addToCart }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredShops = shops.filter(shop =>
    (category === "All" || shop.category === category) &&
    shop.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="section page-section">
      <span className="eyebrow">LOCAL MARKETPLACE</span>
      <h1>Explore Neighbourhood Shops</h1>
      <p>Find everyday essentials from businesses near you.</p>

      <input
        className="page-search"
        placeholder="Search shops or products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="filter-buttons">
        {["All", "Grocery", "Pharmacy"].map(item => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <h2>Nearby Stores</h2>
      <div className="shop-grid">
        {filteredShops.map(shop => (
          <ShopCard key={shop.id} shop={shop} />
        ))}
      </div>

      <h2 className="product-title">Available Products</h2>
      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </section>
  );
}

// LOGIN AND REGISTRATION
function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState("Customer");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Demo only. Real authentication will be connected to the backend.");
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <span className="eyebrow">WELCOME TO LOCALLOOP</span>
        <h1>{isRegister ? "Create your account" : "Welcome back!"}</h1>
        <p>Access your neighbourhood marketplace.</p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input required placeholder="Full Name" />
          )}

          <label>Account Type</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option>Customer</option>
            <option>Shopkeeper</option>
            <option>Delivery Partner</option>
          </select>

          <label>Email Address</label>
          <input type="email" required placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" required minLength="6" placeholder="Enter your password" />

          {isRegister && (
            <input required type="tel" placeholder="Phone Number" />
          )}

          <button className="primary-button" type="submit">
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>

        <p className="auth-switch">
          {isRegister ? "Already registered?" : "New to LocalLoop?"}
          <button onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Login" : "Create an account"}
          </button>
        </p>
      </div>
    </section>
  );
}

// CART AND CHECKOUT
function Cart({ cart, updateQuantity, placeOrder }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="section page-section">
      <span className="eyebrow">YOUR SELECTION</span>
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Discover nearby shops and add products to your cart.</p>
          <Link to="/shops">Explore Shops</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p>{item.shop}</p>
                  <strong>₹{item.price}</strong>
                </div>

                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                  {item.quantity}
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
              </div>
            ))}
          </div>

          <div className="summary-card">
            <h2>Order Summary</h2>
            <p>Subtotal <strong>₹{total}</strong></p>
            <p>Delivery charges <strong>To be calculated</strong></p>
            <div className="summary-total">
              Total <strong>₹{total}</strong>
            </div>
            <button className="primary-button" onClick={placeOrder}>
              Place Order
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// ORDER TRACKING
function Orders({ order }) {
  return (
    <section className="section page-section">
      <span className="eyebrow">ORDER MANAGEMENT</span>
      <h1>My Orders</h1>

      {!order ? (
        <div className="empty-cart">
          <h2>No orders yet</h2>
          <p>Your placed orders will appear here.</p>
          <Link to="/shops">Start Shopping</Link>
        </div>
      ) : (
        <div className="order-card">
          <span className="eyebrow">ORDER CONFIRMED</span>
          <h2>Order #{order.id}</h2>
          <h3>Total: ₹{order.total}</h3>

          <div className="order-timeline">
            <p>🟢 Order placed</p>
            <p>🟡 Preparing your order</p>
            <p>⚪ Ready for pickup</p>
            <p>⚪ Out for delivery</p>
            <p>⚪ Delivered</p>
          </div>

          <p className="demo-note">
            Demo tracking. Live delivery updates will be added through the backend.
          </p>
        </div>
      )}
    </section>
  );
}

// FOOTER
function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="footer-logo">LocalLoop.</Link>
      <p>Empowering local businesses. Delivering convenience.</p>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/shops">Explore Shops</Link>
        <Link to="/login">Login</Link>
      </div>
      <p>© 2026 LocalLoop. All rights reserved.</p>
    </footer>
  );
}

// MAIN APPLICATION
function AppContent() {
  const [cart, setCart] = useState([]);
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  function addToCart(product) {
    setCart(previous => {
      const existing = previous.find(item => item.id === product.id);

      if (existing) {
        return previous.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(id, change) {
    setCart(previous =>
      previous
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  function placeOrder() {
    if (!cart.length) return;

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    setOrder({
      id: Date.now().toString().slice(-6),
      total
    });

    setCart([]);
    navigate("/orders");
  }

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/shops" element={<Shops addToCart={addToCart} />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                updateQuantity={updateQuantity}
                placeOrder={placeOrder}
              />
            }
          />
          <Route path="/orders" element={<Orders order={order} />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}