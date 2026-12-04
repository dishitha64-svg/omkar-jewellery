import React, { useMemo, useState } from "react";
import "./App.css";

const WHATSAPP_NUMBER = "9160160818"; // Replace with your WhatsApp number

const products = [
  {
    id: 1,
    name: "Traditional Necklace",
    category: "Necklaces",
    design: "OMK-N001",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900",
  },
  {
    id: 2,
    name: "Elegant Earrings",
    category: "Earrings",
    design: "OMK-E002",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900",
  },
  {
    id: 3,
    name: "Classic Bangles",
    category: "Bangles",
    design: "OMK-B003",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900",
  },
  {
    id: 4,
    name: "Designer Necklace",
    category: "Necklaces",
    design: "OMK-N004",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900",
  },
  {
    id: 5,
    name: "Traditional Earrings",
    category: "Earrings",
    design: "OMK-E005",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=900",
  },
  {
    id: 6,
    name: "Jewellery Set",
    category: "Sets",
    design: "OMK-S006",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900",
  },
];

const categories = ["All", "Necklaces", "Earrings", "Bangles", "Sets"];

function whatsappLink(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(
    () =>
      activeCategory === "All"
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory]
  );

  const whatsappReady = !WHATSAPP_NUMBER.includes("X");

  function enquire(product) {
    const message = `Hello OMKAR, I am interested in ${product.name}. Design ID: ${product.design}. Please share details and availability.`;
    if (!whatsappReady) {
      alert("Please add your WhatsApp number in src/App.jsx first.");
      return;
    }
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  function contactUs() {
    if (!whatsappReady) {
      alert("Please add your WhatsApp number in src/App.jsx first.");
      return;
    }
    window.open(
      whatsappLink("Hello OMKAR, I would like to know more about your jewellery collections."),
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="website">
      <div className="top-bar">A touch of tradition. A style of your own.</div>

      <header className="navbar">
        <a className="logo" href="#home" aria-label="OMKAR home">
          OMKAR
          <span>ROLLED GOLD JEWELLERY</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#about">Our Story</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">TIMELESS BEAUTY · ELEGANT DESIGNS</p>
            <h1>Elegance in<br />Every Design</h1>
            <p className="hero-copy">
              Discover beautiful rolled gold jewellery for celebrations,
              special moments and everyday elegance.
            </p>
            <a className="gold-button" href="#collections">EXPLORE COLLECTION</a>
          </div>
        </section>

        <section className="intro section-wrap" id="about">
          <p className="eyebrow">WELCOME TO OMKAR</p>
          <h2>Tradition, Crafted with Elegance</h2>
          <p>
            Explore a thoughtfully selected range of rolled gold jewellery.
            From timeless classics to statement designs, find pieces that
            complement your special moments.
          </p>
          <div className="intro-rule"><span>✦</span></div>
        </section>

        <section className="collections" id="collections">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">THE OMKAR COLLECTION</p>
              <h2>Discover Our Designs</h2>
              <p>Browse our sample catalogue and enquire about a design.</p>
            </div>

            <div className="filters" aria-label="Filter products">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={activeCategory === category ? "active" : ""}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} loading="lazy" />
                  </div>
                  <div className="product-info">
                    <p className="design-id">{product.design}</p>
                    <h3>{product.name}</h3>
                    <p className="price">Price and availability on enquiry</p>
                    <button
                      className="enquire-button"
                      type="button"
                      onClick={() => enquire(product)}
                    >
                      Enquire on WhatsApp
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <p className="catalogue-note">
              Product images shown are placeholders. Replace them with actual
              OMKAR product photographs before publishing.
            </p>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>Looking for a Special Design?</h2>
          <p>Contact us for product details, availability and enquiries.</p>
          <button className="gold-button" type="button" onClick={contactUs}>
            CONTACT OMKAR
          </button>
        </section>
      </main>

      <footer>
        <a className="footer-logo" href="#home">OMKAR</a>
        <p>ROLLED GOLD JEWELLERY</p>
        <p className="footer-tagline">Elegance in Every Design.</p>
        <small>© {new Date().getFullYear()} OMKAR. All Rights Reserved.</small>
      </footer>
    </div>
  );
}
