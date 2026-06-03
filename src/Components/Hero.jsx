import Baker1 from "../assets/Baker1.jpg";
export  function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="subtitle">FRESH BREAD & BAKED GOODS</p>
        <h1>AtoZ Bakery</h1>
        <h2>Baked fresh daily</h2>

        <div className="info">
          <span>Jagannaickpur,Kakinada,Andhra Pradesh, India.</span>
        </div>

        <div className="info">
          <span>+91 12345 67890</span>
        </div>

        <div className="timings">
          <p>Monday - Wednesday<br/>9am - 7pm</p>
          <p>Thursday - Saturday<br/>9am - 8pm</p>
          <p>Sunday<br/>9am - 6pm</p>
        </div>

        <button>VIEW PRODUCTS</button>
      </div>

      <div className="hero-image">
        <img src={Baker1} alt="Bakery" />
      </div>
    </section>
  );
}