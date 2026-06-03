import Baker1 from "../assets/Baker1.jpg";
import Bread1 from "../assets/Bread1.jpg";

export function Part4() {
  return (
    <section className="Part4">

      <div className="card-container">

        {/* Left Image */}
        <div className="image-card">
          <img src={Baker1} alt="Baker" />
        </div>

        {/* Text Card */}
        <div className="text-card">
          <h2>
            We've had one goal: to bake the best tasting
            breads, cakes and pastries.
          </h2>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <span>Image from Freepik</span>

          <button>VIEW PRODUCTS</button>
        </div>

        {/* Bottom Image */}
        <div className="bread-card">
          <img src={Bread1} alt="Bread Basket" />
        </div>

      </div>

    </section>
  );
}