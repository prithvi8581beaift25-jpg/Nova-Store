function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-label">THE FUTURE OF TECH</p>

        <h1>
          Technology,
          <br />
          beautifully designed.
        </h1>

        <p className="hero-description">
          Discover products that combine modern design,
          powerful performance and everyday comfort.
        </p>

        <button className="hero-button">
          Shop Now
        </button>
      </div>

      <div className="hero-product">
        <img
          src="https://cdn.dummyjson.com/product-images/smartphones/iphone-13/1.webp"
          alt="Featured smartphone"
        />

        <div className="hero-product-info">
          <p>Featured Product</p>
          <h3>iPhone 13</h3>
          <span>$599</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;