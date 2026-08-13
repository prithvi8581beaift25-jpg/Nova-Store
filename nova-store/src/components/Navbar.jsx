import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">NOVA</div>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">Categories</a>
        <a href="#">New Arrivals</a>
      </div>

      <div className="nav-actions">
        <button>Search</button>
        <button>♡</button>
        <button>🛒</button>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">Categories</a>
          <a href="#">New Arrivals</a>
          <a href="#">Wishlist</a>
          <a href="#">Cart</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;