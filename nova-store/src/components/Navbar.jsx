function Navbar() {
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
      </div>
    </nav>
  );
}

export default Navbar;