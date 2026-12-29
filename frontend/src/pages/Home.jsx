
import { Link } from "react-router-dom";

export default function Home() {
 return (
     <main>
      {/* Hero Section */}
      <section className="hero">
       <div className="hero-bg"></div>

       <div className="container hero-content">
        <div className="hero-label">
         <span>✳</span>
         <small>
          LIVE A LITTLE
          <br />
          BETTER
         </small>
        </div>

        <h1>
         GOOD THINGS
         <br />
         <span>ARE COMING.</span>
        </h1>

        <p>
         Discover products you'll love.
         <br />
         Shop smarter. Live better.
        </p>

        <Link to="/shop" className="btn-primary">
         EXPLORE COLLECTION
        </Link>

        <div className="hero-bottom">
         <span>FIND SOMETHING GOOD</span>
         <span>SCROLL TO EXPLORE ↓</span>
        </div>
       </div>
      </section>

      {/* Shopping Categories */}
      <section className="container category-section">
       <div className="section-heading">
        <span>CURATED FOR YOU</span>
        <h2>Explore our world</h2>
        <p>Find something that makes every day better.</p>
       </div>

       <div className="category-grid">
        <Link to="/shop" className="category-card">
         <div className="category-image category-electronics">
          <span>01</span>
         </div>
         <h3>Electronics</h3>
         <p>Discover more →</p>
        </Link>

        <Link to="/shop" className="category-card">
         <div className="category-image category-fashion">
          <span>02</span>
         </div>
         <h3>Fashion</h3>
         <p>Discover more →</p>
        </Link>

        <Link to="/shop" className="category-card">
         <div className="category-image category-lifestyle">
          <span>03</span>
         </div>
         <h3>Lifestyle</h3>
         <p>Discover more →</p>
        </Link>
       </div>
      </section>

      {/* Shopping CTA */}
      <section className="container home-cta">
       <h2>Good finds. Great prices.</h2>
       <p>Your next favourite product is waiting.</p>
       <Link to="/shop" className="btn-primary">
        SHOP NOW →
       </Link>
      </section>
     </main>
 );
}
